import calendar
from dataclasses import dataclass
from datetime import date
from datetime import datetime
from datetime import timedelta
from decimal import Decimal
from enum import StrEnum

from sqlalchemy import bindparam
from sqlalchemy import text
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from enums.pp_product import Product
from exceptions.api import InvestProjectNotFound
from exceptions.api import MissingPeriodDates
from schemas.oil_production.oil_production import OilProductionFactList
from schemas.oil_production.oil_production import OilProductionPortalDetail
from schemas.oil_production.oil_production import OilProductionPortalList


class ReportDetail(StrEnum):
    DAY = "day"
    MONTH = "month"
    YEAR = "year"


@dataclass
class GetOilProductionFromPortalUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session
    investment_project_id: int
    product: Product
    report_detail: ReportDetail
    start_date: str | None = None
    end_date: str | None = None
    order: str = "desc"

    def __call__(self) -> OilProductionFactList | OilProductionPortalList:
        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            if investment_project is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект с id {self.investment_project_id} не найден в базе данных"
                )

            object_ids = uow.oil_production.get_pp_products_object_ids(
                product=self.product, investment_project_id=investment_project.id
            )

        if not object_ids:
            return OilProductionPortalList(data=[])

        start_date, end_date = self._get_prepared_dates()
        order_type = "DESC" if self.order == "desc" else "ASC"

        match self.report_detail:
            case ReportDetail.YEAR:
                stmt = f"""
                SELECT
                    TO_CHAR(report_date, 'YYYY') AS report_date,
                    object_id,
                    SUM(plan) AS plan_total,
                    SUM(fact) AS fact_total,
                    '' AS comment
                FROM
                    portal.total_production_new_data
                WHERE
                    object_id IN :object_ids
                    AND report_date BETWEEN :start_date AND :end_date
                GROUP BY
                    TO_CHAR(report_date, 'YYYY'),
                    object_id
                ORDER BY
                    report_date {order_type};
                """
            case ReportDetail.MONTH:
                stmt = f"""
                SELECT
                    TO_CHAR(report_date, 'YYYY-MM') AS report_date,
                    object_id,
                    SUM(plan) AS plan_total,
                    SUM(fact) AS fact_total,
                    '' AS comment
                FROM
                    portal.total_production_new_data
                WHERE
                    object_id IN :object_ids
                    AND report_date BETWEEN :start_date AND :end_date
                GROUP BY
                    TO_CHAR(report_date, 'YYYY-MM'),
                    object_id
                ORDER BY
                    report_date {order_type};
                """
            case ReportDetail.DAY:
                stmt = f"""
                SELECT
                    report_date,
                    object_id,
                    SUM(plan) AS plan_total,
                    SUM(fact) AS fact_total,
                    STRING_AGG(comment, '; ') as comment
                FROM
                    portal.total_production_new_data
                WHERE
                    object_id IN :object_ids
                    AND report_date BETWEEN :start_date AND :end_date
                GROUP BY
                    report_date,
                    object_id
                ORDER BY
                    report_date {order_type};
                """
            case _:
                return OilProductionPortalList(data=[])

        with self.ods_session as session:
            stmt = text(stmt).bindparams(
                bindparam("object_ids", expanding=True),
                object_ids=object_ids,
                start_date=start_date,
                end_date=end_date,
            )
            rows = session.execute(stmt).all()

        result = []
        for row in rows:
            report_date = (
                row.report_date
                if not isinstance(row.report_date, date)
                else row.report_date.isoformat()
            )
            plan = (
                row.plan_total / 1000
                if self.product
                in [
                    Product.GAS_PRODUCTION,
                    Product.GAS_INJECTION,
                    Product.WATER_INJECTION,
                    Product.GAS_UTILIZATION,
                ]
                else row.plan_total
            )

            fact = (
                row.fact_total / 1000
                if self.product
                in [
                    Product.GAS_PRODUCTION,
                    Product.GAS_INJECTION,
                    Product.WATER_INJECTION,
                    Product.GAS_UTILIZATION,
                ]
                else row.fact_total
            )

            accum_plan = self._get_accum_plan(report_date, row.object_id, plan)
            if accum_plan:
                if self.product in [
                    Product.GAS_PRODUCTION,
                    Product.GAS_INJECTION,
                    Product.WATER_INJECTION,
                    Product.GAS_UTILIZATION,
                ]:
                    accum_plan = accum_plan / 1000
                accum_plan = round(accum_plan, 2)
            deviation = fact - plan
            deviation_day = fact - accum_plan if accum_plan is not None else None
            if deviation_day:
                deviation_day = round(deviation_day, 2)

            result.append(
                OilProductionPortalDetail(
                    investment_project_id=self.investment_project_id,
                    investment_project_name=investment_project.name,
                    object_id=row.object_id,
                    report_date=report_date,
                    plan=round(plan, 2),
                    fact=round(fact, 2),
                    deviation=round(deviation, 2),
                    accum_plan=accum_plan,
                    deviation_day=deviation_day,
                    comment=None if not row.comment else row.comment,
                )
            )

        return OilProductionPortalList(data=result)

    def _get_prepared_dates(self) -> tuple[date, date]:
        """
        Преобразовывает период для отчета из текстового формата 'MM-YYYY'
        в объекты datetime.date, например:

        ('01-2024', '12-2024') -> (date(2024, 1, 1), date(2024, 12, 31))
        """

        if self.start_date is None or self.end_date is None:
            raise MissingPeriodDates

        start_date = datetime.strptime(self.start_date, "%m-%Y")

        end_date = datetime.strptime(self.end_date, "%m-%Y")
        last_day = calendar.monthrange(end_date.year, end_date.month)[1]
        end_date = end_date.replace(day=last_day)

        start_date, end_date = start_date.date(), end_date.date()

        return start_date, end_date

    def _get_accum_plan(
        self, report_date: str, object_id: int, plan: Decimal
    ) -> Decimal | None:
        """
        Возвращает накопленный план.

        Если месяц (или год) уже закончился, то накопленный план равен плану.

        Если дата отчета - текущий месяц (или год), то накопленный план равен сумме
        плана с первого дня месяца (или года), по вчерашний день.

        Для отчета по дням накопленный план не считается.
        """

        if self.report_detail == ReportDetail.DAY:
            return None

        current_year = datetime.now().strftime("%Y")
        current_month = datetime.now().strftime("%Y-%m")

        if self.report_detail == ReportDetail.YEAR and report_date == current_year:
            accum_plan = self._calculate_year_accum_plan(object_id)
        elif self.report_detail == ReportDetail.MONTH and report_date == current_month:
            accum_plan = self._calculate_month_accum_plan(object_id)
        else:
            accum_plan = plan

        return accum_plan

    def _calculate_year_accum_plan(self, object_id: int) -> Decimal:
        current_date = date.today()

        start_period = f"{current_date.year}.01.01"
        end_period = (current_date - timedelta(days=1)).strftime("%Y.%m.%d")

        stmt = text(
            """
            SELECT
                SUM(plan)
            FROM
                portal.total_production_new_data
            WHERE
                object_id = :object_id
                AND report_date BETWEEN :start_period AND :end_period
            GROUP BY
                TO_CHAR(report_date, 'YYYY')
            """
        )
        params = {
            "object_id": object_id,
            "start_period": start_period,
            "end_period": end_period,
        }

        with self.ods_session as session:
            accum_plan = session.execute(stmt, params).scalar_one_or_none()

        return accum_plan if not None else Decimal("0.0")

    def _calculate_month_accum_plan(self, object_id: int):
        current_date = date.today()

        start_period = f"{current_date.year}.{current_date.month}.01"
        end_period = (current_date - timedelta(days=1)).strftime("%Y.%m.%d")

        stmt = text(
            """
            SELECT
                SUM(plan)
            FROM
                portal.total_production_new_data
            WHERE
                object_id = :object_id
                AND report_date BETWEEN :start_period AND :end_period
            GROUP BY
                TO_CHAR(report_date, 'YYYY-MM')
            """
        )
        params = {
            "object_id": object_id,
            "start_period": start_period,
            "end_period": end_period,
        }

        with self.ods_session as session:
            accum_plan = session.execute(stmt, params).scalar_one_or_none()

        return accum_plan if not None else Decimal("0.0")
