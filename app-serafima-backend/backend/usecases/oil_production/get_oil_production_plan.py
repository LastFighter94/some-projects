from dataclasses import dataclass
from datetime import date
from datetime import datetime

from dateutil.relativedelta import relativedelta
from sqlalchemy import bindparam
from sqlalchemy import text
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from enums.oil_production_period import OilProductionPeriodEnum
from enums.total_production import OilProductionEnum
from exceptions.api import InvestProjectNotFound
from exceptions.api import MissingPeriodDates
from schemas.oil_production.oil_production import OilProductionPlanDetail
from schemas.oil_production.oil_production import OilProductionPlanList
from settings import config


INVEST_PROJECT_NAME_ON_DF06_VALUE_IDS = {
    "Развитие Аянского (Западного) УН": ["142"],
    "Развитие Аянского УН": ["142", "151"],
    "Развитие Большетирского УН": ["21"],
    "Развитие Верхнетирского УН": ["21"],
    "Развитие Даниловского УН": ["148"],
    "Развитие Западно-Ярактинского УН": ["29"],
    "Развитие Марковского УН": ["145"],
    "Развитие Мирнинского УН": ["116"],
    "Развитие Ярактинского УН": ["142"],
}


@dataclass
class GetOilProductionPlanUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session
    investment_project_id: int
    period: OilProductionPeriodEnum
    product: OilProductionEnum
    start_date: str | None = None
    end_date: str | None = None
    monitoring: str | None = None

    def __call__(self) -> OilProductionPlanList:
        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            if investment_project is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект c идентификатором {self.investment_project_id} не найден в базе данных"
                )

            investment_project_name = investment_project.name

        parent_ids = INVEST_PROJECT_NAME_ON_DF06_VALUE_IDS.get(investment_project_name)
        if parent_ids is None:
            return OilProductionPlanList(data=[])

        sql_script = self._get_sql_from_file()

        month_of_report_date = self._generate_months()

        if self.monitoring is None:
            monitoring = f"{datetime.now().year} СД"
        else:
            monitoring = self.monitoring

        monitoring_start_period, monitoring_plan_type = monitoring.split(" ")
        rows = self._get_rows_for_category(
            sql_script,
            month_of_report_date,
            monitoring_start_period,
            monitoring_plan_type,
            parent_ids,
        )
        result = [
            OilProductionPlanDetail(
                investment_project_id=self.investment_project_id,
                investment_project_name=investment_project_name,
                report_month=row.report_month,
                total_value=round(row.total_value, 2),
                monitoring=monitoring,
                product=self.product,
            )
            for row in rows
        ]

        return OilProductionPlanList(data=result)

    def _get_rows_for_category(
        self,
        sql_script: str,
        month_of_report_date: list[str],
        monitoring_start_period: str,
        monitoring_plan_type: str,
        parent_ids: list[str],
    ):
        with self.ods_session as session:
            match self.product:
                case OilProductionEnum.OIL_PRODUCTION:
                    stmt = self._get_statement(
                        sql_script,
                        month_of_report_date,
                        monitoring_start_period,
                        monitoring_plan_type,
                        parent_ids,
                        category="Нефть",
                        product_attrib_id=4,
                    )
                case OilProductionEnum.GAS_INJECTION:
                    another_df_script = sql_script.replace("df06", "df07")
                    stmt = self._get_statement(
                        another_df_script,
                        month_of_report_date,
                        monitoring_start_period,
                        monitoring_plan_type,
                        parent_ids,
                        category="Закачка газа (ВГВ)",
                        product_attrib_id=4,
                    )
                case OilProductionEnum.GAS_PRODUCTION:
                    another_df_script = sql_script.replace("df06", "df07")
                    stmt = self._get_statement(
                        another_df_script,
                        month_of_report_date,
                        monitoring_start_period,
                        monitoring_plan_type,
                        parent_ids,
                        category="Добыча газа, тыс.м3",
                        product_attrib_id=2,
                    )
                case OilProductionEnum.WATER_INJECTION:
                    another_df_script = sql_script.replace("df06", "df08")
                    stmt = self._get_statement(
                        another_df_script,
                        month_of_report_date,
                        monitoring_start_period,
                        monitoring_plan_type,
                        parent_ids,
                        category="Объем закачки в пласт, тыс.м3",
                        product_attrib_id=4,
                        investment_project_attrib_id=26,
                    )
                case OilProductionEnum.WATER_PRODUCTION:
                    another_df_script = sql_script.replace("df06", "df08")
                    stmt = self._get_statement(
                        another_df_script,
                        month_of_report_date,
                        monitoring_start_period,
                        monitoring_plan_type,
                        parent_ids,
                        category="Добыча воды, тыс.м3",
                        product_attrib_id=4,
                        investment_project_attrib_id=26,
                    )
            rows = session.execute(stmt).all()
        return rows

    @staticmethod
    def _get_statement(
        sql_script: str,
        month_of_report_date: list[str],
        monitoring_start_period: str,
        monitoring_plan_type: str,
        parent_ids: list[str],
        category: str,
        product_attrib_id: int,
        investment_project_attrib_id: int = 36,
    ):
        stmt = text(sql_script).bindparams(
            bindparam("parents", expanding=True),
            bindparam("month_of_report_date", expanding=True),
            parents=parent_ids,
            month_of_report_date=month_of_report_date,
            monitoring_start_period=int(monitoring_start_period),
            monitoring_plan_type=monitoring_plan_type,
            category=category,
            attrib_id=product_attrib_id,
            investment_project_attrib_id=investment_project_attrib_id,
        )
        return stmt

    def _get_sql_from_file(self) -> str:
        sql_script_path = f"{config.ROOT_DIR}/scripts/oil_production_plan.sql"

        with open(sql_script_path, "r") as file:
            sql_script = file.read()

        return sql_script

    def _generate_months(self):
        PERIODS = {
            OilProductionPeriodEnum.SIX_MONTH: 6,
            OilProductionPeriodEnum.ONE_YEAR: 12,
            OilProductionPeriodEnum.TWO_YEARS: 24,
            OilProductionPeriodEnum.FIVE_YEARS: 60,
        }

        if self.period == OilProductionPeriodEnum.CUSTOM:
            if self.start_date is None or self.end_date is None:
                raise MissingPeriodDates

            start_date = datetime.strptime(self.start_date, "%m-%Y").date()
            end_date = datetime.strptime(self.end_date, "%m-%Y").date()
        else:
            months_to_add = PERIODS[self.period]
            start_date = datetime.strptime(f"01-{date.today().year}", "%m-%Y").date()
            end_date = start_date + relativedelta(months=months_to_add - 1)

        months = []
        current_date = start_date

        while current_date <= end_date:
            month_str = current_date.strftime("%B_%Y").lower()
            months.append(month_str)

            if current_date.month == 12:
                current_date = date(current_date.year + 1, 1, 1)
            else:
                current_date = date(current_date.year, current_date.month + 1, 1)

        return months
