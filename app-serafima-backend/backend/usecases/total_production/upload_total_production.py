import re
from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import text

from database import SyncODSSessionFactory
from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.total_production import TotalProductionDTO
from settings import config


MONTHS_DICT = {
    1: "январь",
    2: "февраль",
    3: "март",
    4: "апрель",
    5: "май",
    6: "июнь",
    7: "июль",
    8: "август",
    9: "сентябрь",
    10: "октябрь",
    11: "ноябрь",
    12: "декабрь",
}

INVESTMENT_PROJECTS_DICT = {
    "Кийский участок": "Развитие Кийского УН",
    "Большетирский участок": "Развитие Большетирского УН",
    "Верхнетирский участок": "Развитие Верхнетирского УН",
    "Даниловский участок": "Развитие Даниловского УН",
    "Аянский участок": "Развитие Аянского УН",
    "Иктехский участок": "Развитие Иктехского УН",
    "Марковское месторождение участок": "Развитие Марковского УН",
    "Мирнинский участок": "Развитие Мирнинского УН",
    "Западно-Ярактинский участок": "Развитие Западно-Ярактинского УН",
    "Аянский (Западный) участок": "Развитие Аянского (Западного) УН",
    "Ярактинское месторождение участок": "Развитие Ярактинского УН",
}


@dataclass
class DownloadTotalProductionUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: SyncODSSessionFactory

    def __call__(self):
        self.upload_total_production()

    def upload_total_production(self):
        paths = [
            f"{config.ROOT_DIR}/scripts/добыча газа год.sql",
            f"{config.ROOT_DIR}/scripts/закачка газа ВГВ дф07.sql",
            f"{config.ROOT_DIR}/scripts/Объем закачки в пласт, тыс.м3 дф08.sql",
        ]

        category = None
        df_type = None
        result = []

        for path in paths:
            with open(path, "r") as f:
                sql_script = f.read()

            if str(path).endswith("добыча газа год.sql"):
                category = "gas_production"
                df_type = "df07"
            elif str(path).endswith("закачка газа ВГВ дф07.sql"):
                category = "gas_injection"
                df_type = "df07"
            elif str(path).endswith("Объем закачки в пласт, тыс.м3 дф08.sql"):
                category = "water_injection"
                df_type = "df08"

            file_sql_result_years_dict = self.get_result_sql_script(sql_script, df_type)

            investment_projects = set(
                [
                    INVESTMENT_PROJECTS_DICT.get(i[2])
                    for row in file_sql_result_years_dict.values()
                    for i in row
                ]
            )
            investment_project_ids = []
            investment_project_names = []

            if not investment_projects:
                continue
            with self.uow_manager as uow:
                projects = uow.invest_projects.get_ids_by_names(investment_projects)
                if projects:
                    (
                        investment_project_ids,
                        investment_project_names,
                    ) = zip(*projects)

            pydantic_objs = self.get_pydantic_objs(
                file_sql_result_years_dict,
                category,
                investment_project_ids,
                investment_project_names,
            )
            result.extend(pydantic_objs)

        with self.uow_manager as uow:
            uow.total_production.bulk_create_total_production(result)

    @staticmethod
    def get_pydantic_objs(
        rows_dict: dict,
        category: str,
        investment_project_ids: list,
        investment_project_names: list,
    ):
        objs = []
        invest_project_idx = 2
        deposit_idx = 0
        first_month_index = 3

        for cur_year_monitoring, rows in rows_dict.items():
            cur_monitoring_version = cur_year_monitoring[1]
            cur_year = cur_year_monitoring[0]
            for cur_row in rows:
                if INVESTMENT_PROJECTS_DICT.get(cur_row[invest_project_idx]):
                    cur_investment_project_id = [
                        investment_project_ids[i]
                        for i, x in enumerate(investment_project_names)
                        if x
                        == INVESTMENT_PROJECTS_DICT.get(cur_row[invest_project_idx])
                    ][0]
                else:
                    cur_investment_project_id = None
                deposit = cur_row[deposit_idx]

                for month_idx, value in enumerate(cur_row[first_month_index:]):
                    objs.append(
                        (
                            cur_investment_project_id,
                            cur_monitoring_version,
                            f"{MONTHS_DICT.get(month_idx + 1)}_{cur_year}",
                            value,
                            category,
                            deposit,
                        )
                    )
        objs = list(set(objs))
        pydantic_objs = [
            TotalProductionDTO(
                investment_project_id=obj[0],
                monitoring_version=obj[1],
                month_year=obj[2],
                value=obj[3],
                category=obj[4],
                deposit=obj[5],
            )
            for obj in objs
        ]
        return pydantic_objs

    def get_result_sql_script(self, sql_script, df_type):
        monitoring_ids = self.get_monitoring_ids(df_type)
        rows = self.execute_sql_script(sql_script, df_type, monitoring_ids)

        return rows

    def execute_sql_script(self, sql_script, df_type, monitoring_ids):
        cur_year = datetime.now().year
        all_years_result = {}
        with self.ods_session as session:
            max_contract_version = session.execute(
                text(
                    f"select max({df_type}_contract_version) from df.{df_type}_attribute"
                )
            ).scalar()

            for year in range(cur_year, cur_year + 3):
                for monitoring_id, monitoring_name in monitoring_ids.items():
                    cur_sql_script = sql_script.replace(str(cur_year), str(year))
                    cur_sql_script = cur_sql_script.replace(
                        "')",
                        f"' and df.{df_type}_attribute.{df_type}_contract_version = {max_contract_version})",
                    )
                    cur_monitoring_sql_script = re.sub(
                        rf"and dv.{df_type}_id=(\d+)",
                        f"and dv.{df_type}_id={monitoring_id}",
                        cur_sql_script,
                    )
                    result = session.execute(text(cur_monitoring_sql_script)).all()
                    all_years_result[(year, monitoring_name)] = result
        return all_years_result

    def get_monitoring_ids(self, df_type):
        monitoring_ids = {}
        with self.ods_session as session:
            stmt = session.execute(
                text(
                    f"select {df_type}_start_period, {df_type}_plan_type, {df_type}_id from df.{df_type}_entity"
                )
            ).all()
            for row in stmt:
                monitoring_ids[row[2]] = f"{row[0]} {row[1]}"

        return monitoring_ids
