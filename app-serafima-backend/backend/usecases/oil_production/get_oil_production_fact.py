import calendar
from dataclasses import dataclass
from datetime import date
from datetime import datetime

from dateutil.relativedelta import relativedelta
from sqlalchemy import bindparam
from sqlalchemy import text
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from enums.oil_production_period import OilProductionPeriodEnum
from exceptions.api import InvestProjectNotFound
from exceptions.api import MissingPeriodDates
from schemas.oil_production.oil_production import OilProductionFactDetail
from schemas.oil_production.oil_production import OilProductionFactList


INVEST_PROJECT_NAME_ON_OBJECT_IDS = {
    "Развитие Аянского (Западного) УН": [103],
    "Развитие Аянского УН": [91],
    "Развитие Большетирского УН": [79],
    "Развитие Верхнетирского УН": [88],
    "Развитие Даниловского УН": [73],
    "Развитие Западно-Ярактинского УН": [85, 100],
    "Развитие Марковского УН": [76],
    "Развитие Мирнинского УН": [106],
    "Развитие Ярактинского УН": [61],
}


@dataclass
class GetOilProductionFactUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session
    investment_project_id: int
    period: OilProductionPeriodEnum
    start_date: str | None = None
    end_date: str | None = None

    def __call__(self) -> OilProductionFactList:
        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            if investment_project is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект с id {self.investment_project_id} не найден в базе данных"
                )

            investment_project_name = investment_project.name

        object_ids = INVEST_PROJECT_NAME_ON_OBJECT_IDS.get(investment_project_name)

        if object_ids is None:
            return OilProductionFactList(data=[])

        start_date, end_date = self._get_prepared_dates()

        stmt = """
        SELECT
            TO_CHAR(report_date, 'YYYY-MM') AS report_month,
            SUM(fact) AS total_value
        FROM
            portal.total_production_new_data
        WHERE
            object_id IN :object_ids
            AND report_date BETWEEN :start_date AND :end_date
        GROUP BY
            TO_CHAR(report_date, 'YYYY-MM')
        ORDER BY
            report_month DESC;
        """

        with self.ods_session as session:
            stmt = text(stmt).bindparams(
                bindparam("object_ids", expanding=True),
                object_ids=object_ids,
                start_date=start_date,
                end_date=end_date,
            )
            rows = session.execute(stmt).all()

        result = [
            OilProductionFactDetail(
                investment_project_id=self.investment_project_id,
                investment_project_name=investment_project_name,
                report_month=row.report_month,
                total_value=row.total_value,
            )
            for row in rows
        ]

        return OilProductionFactList(data=result)

    def _get_prepared_dates(self) -> tuple[date, date]:
        PERIODS = {
            OilProductionPeriodEnum.SIX_MONTH: 6,
            OilProductionPeriodEnum.ONE_YEAR: 12,
            OilProductionPeriodEnum.TWO_YEARS: 24,
            OilProductionPeriodEnum.FIVE_YEARS: 60,
        }

        if self.period == OilProductionPeriodEnum.CUSTOM:
            if self.start_date is None or self.end_date is None:
                raise MissingPeriodDates

            start_date = datetime.strptime(self.start_date, "%m-%Y")

            end_date = datetime.strptime(self.end_date, "%m-%Y")
            last_day = calendar.monthrange(end_date.year, end_date.month)[1]
            end_date = end_date.replace(day=last_day)
        else:
            end_date = date.today()
            last_day = calendar.monthrange(end_date.year, end_date.month)[1]
            end_date = end_date.replace(day=last_day)

            months_to_subtract = PERIODS[self.period]
            start_date = end_date - relativedelta(months=months_to_subtract - 1)
            start_date = start_date.replace(day=1)

        return start_date, end_date
