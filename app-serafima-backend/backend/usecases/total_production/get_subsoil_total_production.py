from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import OrderNotFoundError
from models.temp.total_production import TotalProductionModel
from schemas.temp.total_production import SubsoilTotalProductionSum
from schemas.temp.total_production import SubsoilTotalProductionSumList
from usecases.total_production.get_total_production import month_mapping


@dataclass
class GetSubsoilTotalProductionUseCase:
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
            result = uow.total_production.get_value_sum(
                self.investment_project_id, self.category, self.monitoring_version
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
            sum_idx = 0
            month_year_idx = 1

            for item in sorted_result:
                if start_date and end_date:
                    year, month = self.parse_date(item)
                    current_date = datetime.strptime(
                        f"01-{month}-{year}", "%d-%m-%Y"
                    ).date()
                    if not (start_date <= current_date <= end_date):
                        continue
                pydantic_objs.append(
                    SubsoilTotalProductionSum(
                        investment_project_id=self.investment_project_id,
                        investment_project_name=investment_project_name,
                        monitoring_version=self.monitoring_version,
                        category=self.category,
                        sum=round(item[sum_idx] / 1000, 3)
                        if self.category in ["water_injection", "gas_injection"]
                        else item[sum_idx],
                        month_year=item[month_year_idx],
                    )
                )
            return SubsoilTotalProductionSumList(items=pydantic_objs)

    @staticmethod
    def parse_date(row: TotalProductionModel) -> tuple:
        month, year = row.month_year.split("_")
        return int(year), month_mapping[month]
