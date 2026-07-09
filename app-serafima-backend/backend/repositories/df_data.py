import json
from datetime import datetime
from http import HTTPStatus
from typing import Optional
from typing import Sequence

import requests
from loguru import logger
from psycopg2 import IntegrityError
from ratelimit import limits
from ratelimit import sleep_and_retry
from sqlalchemy import insert
from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from exceptions.api import DFDataError
from exceptions.api import DFDataNotFound
from exceptions.api import KPR_BPMNNotFoundError
from exceptions.api import KPRDataNotFound
from models.df.df_catalog import DFCatalogModel
from models.df.df_data import DFDataModel
from models.df.df_data import DFType
from models.df.df_document import DFDocumentModel
from models.df.df_plan_info import DFPlanInfoModel
from models.df.kpr_bpmn import KPR_BPMNModel
from models.df.kpr_data import KPRDataModel
from schemas.df.df_data import DFCatalogUpdate
from schemas.df.df_data import DFDocumentData
from schemas.df.df_data import DFReportData
from schemas.df.kpr_bpmn import KPR_BPMNCreate
from schemas.df.kpr_bpmn import KPR_BPMNUpdate
from settings import config


class SyncDFDataRepository:
    """Синхронный репозиторий для хранения информации о различных ДФ"""

    def __init__(self, session: Session):
        self.session = session

    @sleep_and_retry
    @limits(calls=100, period=60)  # 100 запросов в минуту
    def load_report_data_from_df_service(self, df_type: str, uuid: str) -> list:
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
        timeout_sec = 10
        current_offset = 0

        while True:
            data = {
                "df": df_converter[df_type],
                "uuid": uuid,
                "limit": limit,
                "offset": current_offset,
            }
            headers = {"content-type": "application/json"}

            try:
                response = requests.post(
                    f"{config.DF_EXTERNAL_SERVICE_URL}/data",
                    data=json.dumps(data),
                    headers=headers,
                    timeout=timeout_sec,
                )
            except Exception as exc:
                logger.error(f"Sync data with DF-service error: {exc}")
                raise DFDataNotFound

            if response.status_code != HTTPStatus.OK:
                logger.error(
                    f"DF report service! Status: {response.status_code}, content: {response.content}"
                )
                return []

            json_data = response.json()
            if "rows" not in json_data.keys():
                break
            items: list = json_data["rows"]
            result_list.extend(items)

            if len(items) < limit:
                break
            current_offset += limit
        return result_list

    def get_all(self) -> Sequence[DFDataModel]:
        return self.get_by_filter()

    def get_by_filter(self, df_type: str = None) -> Sequence[DFDataModel]:
        stmt = select(DFDataModel)

        if df_type:
            stmt = stmt.where(DFDataModel.df_type == df_type)

        stmt = stmt.order_by(DFDataModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(
        self,
        df_data_id: int,
    ) -> DFDataModel:
        stmt = (
            select(DFDataModel)
            .where(
                DFDataModel.id == df_data_id,
            )
            .order_by(DFDataModel.id)
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise DFDataNotFound
        return obj

    def get_catalog_all(self) -> Sequence[DFCatalogModel]:
        return self.get_catalog_by_filter()

    def get_df_plan_info_all(
        self, is_new: Optional[bool] = None
    ) -> Sequence[DFPlanInfoModel]:
        stmt = select(DFPlanInfoModel)
        if is_new:
            stmt = stmt.where(DFPlanInfoModel.calendar_id == None)  # noqa
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_df_documents_all(
        self, is_new: Optional[bool] = None
    ) -> Sequence[DFDocumentModel]:
        stmt = select(DFDocumentModel)
        if is_new:
            stmt = stmt.where(DFDocumentModel.calendar_id == None)  # noqa
        result = self.session.execute(stmt)
        return result.scalars().all()

    def create_or_update_df_document(
        self, to_upsert: DFDocumentData, updated_date: datetime
    ):
        stmt = select(DFDocumentModel)
        stmt = stmt.where(
            DFDocumentModel.document_id == to_upsert.document_id,
            DFDocumentModel.current_date == to_upsert.current_date,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if not obj:
            to_upsert.updated = None
            to_upsert.modify_fields = None
            stmt = insert(DFDocumentModel).values([to_upsert.model_dump()])
            self.session.execute(stmt)
        else:
            modify_fields = []
            if obj.description != to_upsert.description:
                modify_fields.append("description")
                obj.description = to_upsert.description
            if obj.file_name != to_upsert.file_name:
                modify_fields.append("file_name")
                obj.file_name = to_upsert.file_name
            if obj.document_status != to_upsert.document_status:
                modify_fields.append("document_status")
                obj.document_status = to_upsert.document_status
            if obj.responsible_users != to_upsert.responsible_users:
                modify_fields.append("responsible_users")
                obj.responsible_users = to_upsert.responsible_users
            if modify_fields:
                obj.updated = updated_date
                obj.modify_fields = "; ".join(modify_fields)
                logger.info(
                    f"Found at {updated_date} modify_fileds: {modify_fields}, object {obj}"
                )
        self.session.commit()

    def get_catalog_by_filter(
        self,
        df_type: str = None,
        is_new: Optional[bool] = None,
    ) -> Sequence[DFCatalogModel]:
        stmt = select(DFCatalogModel)

        if df_type:
            stmt = stmt.where(DFCatalogModel.df_type == df_type)
        if is_new:
            stmt = stmt.where(
                or_(
                    DFCatalogModel.calendar_id == None,  # noqa
                    DFCatalogModel.created_at >= datetime.now(),
                )
            )

        stmt = stmt.order_by(DFCatalogModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_catalog_by_id(
        self,
        df_catalog_id: int,
    ) -> DFCatalogModel:
        stmt = (
            select(DFCatalogModel)
            .where(
                DFCatalogModel.id == df_catalog_id,
            )
            .order_by(DFCatalogModel.id)
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise DFDataNotFound
        return obj

    def get_valid_df_catalogs_for_report(
        self,
    ) -> DFCatalogModel:
        stmt = select(DFCatalogModel).where(
            or_(
                DFCatalogModel.report_date < DFCatalogModel.fact_date,
                DFCatalogModel.report_date == None,  # noqa
            )
        )
        result = self.session.execute(stmt)
        return result.scalars().all()

    def update_catalog(
        self,
        df_catalog_id: int,
        to_update: DFCatalogUpdate,
        need_result=True,
    ) -> DFCatalogModel | None:
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=DFCatalogModel)
            .where(DFCatalogModel.id == df_catalog_id)
            .values(update_data)
        )
        try:
            self.session.execute(statement=update_stmt)
            self.session.flush()
        except IntegrityError as exc:
            raise DFDataError(str(exc.orig))
        return (
            self.get_catalog_by_id(df_catalog_id=df_catalog_id) if need_result else None
        )

    def get_df_report(
        self, df_type: str, uuid: str, plan_type: str
    ) -> list[DFReportData]:
        pydantic_objs = []
        rows = self.load_report_data_from_df_service(df_type, str(uuid))
        try:
            for row in rows:
                if row["is_deleted"]:
                    continue
                obj = DFReportData(
                    df_id=row["id"],
                    value=row["value"],
                    description=row["attrib_description"],
                    row_id=row["row_id"],
                    order_num=row["attrib_order_num"],
                )
                pydantic_objs.append(obj)
        except Exception:
            raise DFDataNotFound
        return sorted(pydantic_objs, key=lambda x: x.row_id)

    def get_kpr_all(self, invest_project_id: int = None) -> Sequence[KPRDataModel]:
        stmt = select(KPRDataModel)
        if invest_project_id:
            stmt = stmt.where(
                KPRDataModel.investment_project_id == invest_project_id,
            )

        stmt = stmt.order_by(KPRDataModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_kpr_by_id(
        self,
        kpr_data_id: int,
    ) -> KPRDataModel:
        stmt = (
            select(KPRDataModel)
            .where(
                KPRDataModel.id == kpr_data_id,
            )
            .order_by(KPRDataModel.id)
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise KPRDataNotFound
        return obj

    def create_kpr_bpmn(self, creation_data: KPR_BPMNCreate):
        kpr_bpmn = KPR_BPMNModel(
            xml_txt=creation_data.xml_txt,
            version_id=creation_data.version_id,
            timeline_from=creation_data.timeline_from,
            timeline_to=creation_data.timeline_to,
            created_by_id=creation_data.created_by_id,
            updated_by_id=creation_data.updated_by_id,
            updated_at=datetime.now(),
            investment_project_id=creation_data.investment_project_id,
        )
        self.session.add(kpr_bpmn)
        self.session.flush()
        return kpr_bpmn

    def get_all_kpr_bpmns(self):
        stmt = select(KPR_BPMNModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def delete_kpr_bpmn(self, kpr_bpmn_id: int):
        stmt = select(KPR_BPMNModel).where(KPR_BPMNModel.id == kpr_bpmn_id)
        result = self.session.execute(stmt).scalars().first()
        if result:
            self.session.delete(result)
            return self.session.flush()
        raise KPR_BPMNNotFoundError

    def update_kpr_bpmn(self, kpr_bpmn_id: int, update_data: KPR_BPMNUpdate):
        stmt = select(KPR_BPMNModel).where(KPR_BPMNModel.id == kpr_bpmn_id)
        result = self.session.execute(stmt).scalars().first()
        if result:
            if update_data.xml_txt:
                result.xml_txt = update_data.xml_txt
            if update_data.version_id:
                result.version_id = update_data.version_id
            if update_data.timeline_from:
                result.timeline_from = update_data.timeline_from
            if update_data.timeline_to:
                result.timeline_to = update_data.timeline_to
            if update_data.updated_by_id:
                result.updated_by_id = update_data.updated_by_id
            if update_data.investment_project_id:
                result.investment_project_id = update_data.investment_project_id
            result.updated_at = datetime.now()
            self.session.flush()
            return result
        raise KPR_BPMNNotFoundError
