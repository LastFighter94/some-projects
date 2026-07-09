import json
import os
import re
from datetime import datetime
from http import HTTPStatus
from typing import Any
from typing import Optional

import requests
from dateutil.relativedelta import relativedelta
from loguru import logger
from pydantic import ValidationError
from ratelimit import limits
from ratelimit import sleep_and_retry
from sqlalchemy import text
from sqlalchemy import TextClause
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.exc import IntegrityError

from database import SyncODSSessionFactory
from database import SyncSessionFactory
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import DFDataError
from exceptions.api import DFDataNotFound
from models.df.df_data import DFDataModel
from models.df.df_data import DFType
from models.df.df_plan_info import DFPlanInfoModel
from models.projects.investment_projects import InvestmentProjectModel
from repositories.investment_projects import SyncInvestmentProjectsRepository
from schemas.df.df_data import DFData
from schemas.df.df_data import DFDataCreate
from schemas.df.df_data import DFDocumentData
from schemas.df.df_data import DFPlanData
from schemas.df.df_data import DFPlanDataCreate
from schemas.df.kpr_data import KPRDataUpsert
from schemas.projects.investment_project import InvestmentProject
from settings import config
from usecases.calendar.calendar import UpdateCalendarDataUseCase
from usecases.df_data.export_df_report import ExportDFReportUseCase


class DataLoaderFromSerafimaService:
    """Синхронизация DF-объектов н внешней базе и локальной базе"""

    timeout_sec = 10

    def _build_kpr_sql_query(self) -> TextClause:
        query = text(
            """SELECT kpr_row_id as row_id, v.kpr_value as value, a.kpr_attrib_name as attrib_name,
                a.kpr_attrib_order_num as order_num FROM df.kpr_value v
                JOIN df.kpr_attribute a
                ON v.kpr_attrib_id = a.kpr_attrib_id
                WHERE a.kpr_attrib_name in
                ('ИнвестиционныйПроект', 'ОперацияНаименование', 'ДатаОкончанияПлан', 'Статус')
                ORDER BY kpr_row_id, a.kpr_attrib_order_num;
            """
        )
        return query

    @sleep_and_retry
    @limits(calls=100, period=60)  # 100 запросов в минуту
    def _load_custom_data_from_df_service(self, df_type: str) -> list:
        result_list = []

        df_converter = {
            DFType.DF_01.value: "ДФ01",
            DFType.DF_02.value: "ДФ02",
            DFType.DF_03.value: "ДФ03_ФАКТ",
            DFType.DF_03_PLAN.value: "ДФ03_ПЛАН",
            DFType.DF_04.value: "ДФ04",
            DFType.DF_06.value: "ДФ06",
            DFType.DF_07.value: "ДФ07",
            DFType.DF_08.value: "ДФ08",
            DFType.DF_16.value: "ДФ16",
        }

        limit = 20000

        current_offset = 0

        while True:
            data = {
                "df": df_converter[df_type],
                "limit": limit,
                "offset": current_offset,
            }
            headers = {"content-type": "application/json"}

            try:
                response = requests.post(
                    config.DF_EXTERNAL_SERVICE_URL,
                    data=json.dumps(data),
                    headers=headers,
                    timeout=self.timeout_sec,
                )
            except Exception as exc:
                logger.error(f"Sync data with DF-service error: {exc}")
                raise DFDataNotFound

            if response.status_code != HTTPStatus.OK:
                logger.error(
                    f"Error from DF-service: response: {response.status_code}, error: {response.content}"
                )
                return []

            json_data = response.json()
            input_keys = json_data.keys()

            if "status" in input_keys:
                logger.error(
                    f"Error from DF-service: response: {response.status_code}, error: {response.content}"
                )
                return []

            if "entities" not in input_keys:
                break

            items = json_data["entities"]
            result_list.extend(items)
            if len(items) < limit:
                break
            current_offset += limit
        return result_list

    def _load_calendar_data_from_df_service(
        self, month: int, year: int
    ) -> tuple[list[DFPlanData], list[DFDocumentData]]:
        df_converter = {
            "ДФ 01": DFType.DF_01,
            "ДФ 02": DFType.DF_02,
            "ДФ 03": DFType.DF_03,
            "ДФ 04": DFType.DF_04,
            "ДФ 06": DFType.DF_06,
            "ДФ 07": DFType.DF_07,
            "ДФ 08": DFType.DF_08,
            "ДФ 16": DFType.DF_16,
        }

        data = {
            "month": month,
            "year": year,
        }
        headers = {"content-type": "application/json"}

        try:
            response = requests.post(
                config.CALENDAR_EXTERNAL_SERVICE_URL,
                data=json.dumps(data),
                headers=headers,
                timeout=self.timeout_sec,
            )
        except Exception as exc:
            logger.error(f"Sync data with DF-Calendar-service error: {exc}")
            raise DFDataNotFound

        items = response.json()

        if "status" in items.keys():
            logger.error(
                f"Error from DF-service: response: {response.status_code}, error: {response.content}"
            )
            return [], []

        df_plan_list = []
        df_document_list = []
        for current_date_item in items.keys():
            current_date = datetime.strptime(current_date_item, "%Y-%m-%d")
            for row in items[current_date_item]:
                if row["object_type"] == "Документ":
                    doc = DFDocumentData(
                        current_date=current_date,
                        description=row["object_name"],
                        file_name=row["object_filename"],
                        responsible_users=row["object_responsible_list"],
                        document_id=row["object_id"],
                        document_status=row["object_status"],
                    )
                    df_document_list.append(doc)
                elif row["object_type"] == "ДФ":
                    df_type = df_converter.get(row["object_name"])
                    if df_type:
                        df_plan = DFPlanDataCreate(
                            df_type=df_type,
                            deadline=current_date,
                            description=row["object_fullname"],
                            source_department=row["object_dept_owner"],
                            responsible_users=row["object_responsible_list"],
                        )
                        df_plan_list.append(df_plan)
        return df_plan_list, df_document_list

    def _load_custom_df_data_from_db(self) -> list[DFDataCreate]:
        pydantic_objs = []
        for df_type in [item.value for item in DFType]:
            rows = self._load_custom_data_from_df_service(df_type)
            try:
                for row in rows:
                    obj = DFData.model_validate(row)
                    obj = DFDataCreate(df_type=df_type, **dict(obj))
                    pydantic_objs.append(obj)
            except ValidationError as exc:
                logger.error(f"Sync DF-data with DB error: {str(exc.orig)}")

        return pydantic_objs

    def _find_investment_project_by_name(
        self, name: str
    ) -> Optional[InvestmentProjectModel]:
        name_list = name.split()
        try:
            partial_name = f"{name_list[0]} {name_list[1]}"
            with SyncSessionFactory() as session:
                rep = SyncInvestmentProjectsRepository(session=session)
                return rep.get_by_name(name=partial_name, partial=True)
        except Exception:
            return None

    def _load_kpr_data_from_db(self, session: Any) -> list[KPRDataUpsert]:
        pydantic_objs = []
        obj_attrs = {
            "ОперацияНаименование": "operation_name",
            "ДатаОкончанияПлан": "end_plan_dt",
            "Статус": "operation_status",
            "ИнвестиционныйПроект": "investment_project",
        }
        with session:
            statement = self._build_kpr_sql_query()
            rows = session.execute(statement).all()
            try:
                ignore_row_id = -1
                current_row_id = -1
                current_data = None
                for item in rows:
                    row_id = item[0]
                    value = item[1]
                    attrib_name = item[2]

                    if ignore_row_id == row_id:
                        continue
                    if current_row_id != row_id:
                        current_row_id = row_id
                        ignore_row_id = -1
                        if current_data:
                            pydantic_objs.append(current_data)
                        current_data = KPRDataUpsert()

                    current_data.row_id = row_id

                    if attrib_name == "ИнвестиционныйПроект":
                        value = self._find_investment_project_by_name(name=value)
                        # Проект не найден в базе. Пропускаем остальные поля
                        if not value:
                            ignore_row_id = row_id
                            current_data = None
                            continue
                        value = InvestmentProject.model_validate(value)

                    if attrib_name == "Статус":
                        value = "Завершена" if value == "TK_Complete" else None

                    setattr(current_data, obj_attrs[attrib_name], value)
            except Exception as exc:
                logger.error(f"Sync KPR-data with DB error: {str(exc.orig)}")

        return pydantic_objs

    def _insert_custom_df_data_to_local_db(self, to_insert_list: list[DFDataCreate]):
        with SyncSessionFactory() as session:
            try:
                dumps = [x.model_dump() for x in to_insert_list]
                query = insert(DFDataModel).values(dumps)
                query = query.on_conflict_do_update(
                    index_elements=[
                        "df_type",
                        "uuid",
                        "plan_type",
                    ],
                    set_={
                        DFDataModel.version: query.excluded.version,
                        DFDataModel.start_period: query.excluded.start_period,
                        DFDataModel.df_created: query.excluded.df_created,
                        DFDataModel.plan_type: query.excluded.plan_type,
                        DFDataModel.is_approved: query.excluded.is_approved,
                    },
                )
                session.execute(query)
                session.commit()
            except IntegrityError as exc:
                logger.error(f"Sync DF-data with DB error: {str(exc.orig)}")

    def _insert_df_documents_to_local_db(self, to_insert_list: list[DFDocumentData]):
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            now_date = datetime.now().date()
            for doc in to_insert_list:
                uow.df_data.create_or_update_df_document(doc, now_date)

    def _insert_df_plan_to_local_db(self, to_insert_list: list[DFPlanDataCreate]):
        with SyncSessionFactory() as session:
            stmt = insert(DFPlanInfoModel).values(
                [df_plan.model_dump() for df_plan in to_insert_list]
            )
            stmt = stmt.on_conflict_do_update(
                index_elements=["df_type", "deadline", "description"],
                set_={
                    "source_department": stmt.excluded.source_department,
                    "responsible_users": stmt.excluded.responsible_users,
                },
            )
            session.execute(stmt)
            session.commit()

    def _upsert_df_catalog_to_local_db(self, to_upsert_list: list[DFDataCreate]):
        with SyncSessionFactory() as session:
            for df_data in to_upsert_list:
                fact_date = df_data.df_created if df_data.is_approved else None

                if fact_date:
                    fact_date = f"'{fact_date}'"
                else:
                    fact_date = "NULL"

                query = f"""
                    INSERT INTO serafima.df_catalog (df_type, row_df_data_uuid, fact_date)
                    VALUES ('{df_data.df_type}', '{df_data.uuid}', {fact_date})
                    ON CONFLICT (df_type, row_df_data_uuid)
                    DO UPDATE SET
                    df_type = '{df_data.df_type}',
                    row_df_data_uuid = '{df_data.uuid}',
                    fact_date = {fact_date}
                """
                session.execute(text(query))
            session.commit()

    def _upsert_kpr_data_to_local_db(self, to_upsert_list: list[KPRDataUpsert]):
        with SyncSessionFactory() as session:
            for kpr_data in to_upsert_list:
                if kpr_data.operation_status:
                    op_status = f"'{kpr_data.operation_status}'"
                else:
                    op_status = "NULL"

                query = f"""
                    INSERT INTO serafima.kpr_data (row_id, operation_name, end_plan_dt, operation_status,
                    investment_project_id)
                    VALUES ({kpr_data.row_id}, '{kpr_data.operation_name}', '{kpr_data.end_plan_dt}',
                    {op_status}, {kpr_data.investment_project.id})
                    ON CONFLICT (row_id, operation_name, investment_project_id)
                    DO UPDATE SET
                    operation_name = '{kpr_data.operation_name}',
                    end_plan_dt = '{kpr_data.end_plan_dt}',
                    operation_status = {op_status},
                    updated_at = NOW(),
                    investment_project_id = {kpr_data.investment_project.id};
                """
                session.execute(text(query))
            session.commit()

    def _remove_old_df_reports(self):
        for file in os.listdir(config.EXCEL_REPORT_FOLDER):
            if re.search("\\.xlsx$", file):
                os.remove(os.path.join(config.EXCEL_REPORT_FOLDER, file))

    def _sync_df_plan_with_row_df(
        self,
        from_month: int,
        from_year: int,
        to_month: int,
        to_year: int,
    ):
        with SyncSessionFactory() as session:
            for df_type in [item.value for item in DFType]:
                query = f"""update serafima.df_data set df_plan_info_id =
                    (select id from serafima.df_plan_info where df_type = '{df_type}' and
                    deadline >= '{from_year}-{from_month}-01' and deadline < '{to_year}-{to_month}-01')
                    where is_approved = True and df_type = '{df_type}' and
                    start_period = {from_year} and
                    (
                        like(plan_type, 'М-{'0' if from_month < 10 else ''}{from_month}') or
                        like(plan_type, 'ТМ-{'0' if from_month < 10 else ''}{from_month}')
                    );
                    """
                session.execute(text(query))
            session.commit()

    def _sync_df_document_with_camunda_report(
        self, df_document_list: list[DFDocumentData]
    ):
        with SyncSessionFactory() as session:
            for doc in df_document_list:
                query = f"""update serafima.camunda_query_report set plan_document_id =
                    (select id from serafima.df_document where document_id = {doc.document_id}
                    and "current_date" = '{doc.current_date}')
                    where completion_date = '{doc.current_date}' and document_id = {doc.document_id};
                    """
                session.execute(text(query))
            session.commit()

    def _update_calendar_data(self):
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            update_usecase = UpdateCalendarDataUseCase(uow_manager)
            update_usecase()

    def sync_data(self):
        custom_df_data = self._load_custom_df_data_from_db()
        self._insert_custom_df_data_to_local_db(to_insert_list=custom_df_data)
        self._upsert_df_catalog_to_local_db(to_upsert_list=custom_df_data)

        # После обновления ДФ строим календарь с прошлого и на 2 месяца
        for i in range(-3, 2):
            current_date = datetime.now().date() + relativedelta(months=i)
            df_plan_list, df_document_list = self._load_calendar_data_from_df_service(
                month=current_date.month, year=current_date.year
            )

            next_month_date = current_date + relativedelta(months=1)

            self._insert_df_plan_to_local_db(to_insert_list=df_plan_list)
            self._sync_df_plan_with_row_df(
                current_date.month,
                current_date.year,
                next_month_date.month,
                next_month_date.year,
            )

            self._insert_df_documents_to_local_db(to_insert_list=df_document_list)
            self._sync_df_document_with_camunda_report(df_document_list)

        custom_kpr_data = self._load_kpr_data_from_db(session=SyncODSSessionFactory())
        self._upsert_kpr_data_to_local_db(to_upsert_list=custom_kpr_data)

        self._update_calendar_data()

        self._remove_old_df_reports()

        logger.info("Sync DF-data with DB is completed!")

    def generate_df_reports(self):
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            with uow_manager as uow:
                df_catalog_list = uow.df_data.get_valid_df_catalogs_for_report()
        for item in df_catalog_list:
            df_data_id = item.id
            try:
                with SyncSessionFactory() as session:
                    uow = SyncUnitOfWork(session)
                    uow_manager = SyncUnitOfWorkManager(uow)
                    export_df_report_use_case = ExportDFReportUseCase(
                        uow_manager=uow_manager, df_data_id=df_data_id
                    )
                    export_df_report_use_case()
            except (DFDataNotFound, DFDataError) as exc:
                logger.warning(exc.msg)
            except Exception as exc:
                logger.warning(str(exc))

    def load_menu(self) -> list[dict]:
        try:
            response = requests.get(
                config.MENU_EXTERNAL_SERVICE_URL,
                timeout=self.timeout_sec,
            )

            if response.status_code != HTTPStatus.OK:
                logger.error(
                    f"Error from Menu-service: response: {response.status_code}, error: {response.content}"
                )
                return []
            return response.json()
        except Exception as exc:
            logger.error(f"Error from Menu-service: {exc}")
            return []
