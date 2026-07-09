from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import OrderNotFoundError
from models.temp.total_production import TotalProductionModel
from schemas.temp.total_production import TotalProductionListResponse
from schemas.temp.total_production import TotalProductionResponse

month_mapping = {
    "январь": 1,
    "февраль": 2,
    "март": 3,
    "апрель": 4,
    "май": 5,
    "июнь": 6,
    "июль": 7,
    "август": 8,
    "сентябрь": 9,
    "октябрь": 10,
    "ноябрь": 11,
    "декабрь": 12,
}


@dataclass
class GetTotalProductionUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int
    category: str
    monitoring_version: str
    order: str
    start_date: str = None
    end_date: str = None

    def __call__(self):
        start_date = None
        end_date = None
        if self.order not in ["asc", "desc"]:
            raise OrderNotFoundError
        if self.start_date and self.end_date:
            start_date = datetime.strptime(f"01-{self.start_date}", "%d-%m-%Y").date()
            end_date = datetime.strptime(f"01-{self.end_date}", "%d-%m-%Y").date()
        with self.uow_manager as uow:
            result = uow.total_production.get_total_production(
                self.investment_project_id,
                self.monitoring_version,
                self.category,
            )
            match self.order:
                case "asc":
                    sorted_result = sorted(result, key=self.parse_date)
                case "desc":
                    sorted_result = sorted(result, key=self.parse_date, reverse=True)
            investment_project_name = uow.invest_projects.get_by_id(
                self.investment_project_id
            ).name

            pydantic_objs = []
            for row in sorted_result:
                if start_date and end_date:
                    year, month = self.parse_date(row)
                    current_date = datetime.strptime(
                        f"01-{month}-{year}", "%d-%m-%Y"
                    ).date()
                    if not (start_date <= current_date <= end_date):
                        continue
                pydantic_objs.append(
                    TotalProductionResponse(
                        investment_project_id=self.investment_project_id,
                        investment_project_name=investment_project_name,
                        monitoring_version=self.monitoring_version,
                        category=self.category,
                        month_year=row.month_year,
                        value=row.value,
                        deposit=row.deposit,
                    )
                )
            return TotalProductionListResponse(items=pydantic_objs)

    @staticmethod
    def parse_date(row: TotalProductionModel) -> tuple:
        month, year = row.month_year.split("_")
        return int(year), month_mapping[month]
