from dataclasses import dataclass
from datetime import date
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel


class FactorAnalysisResponse(ConfBaseModel):
    id: int
    investment_project_id: int
    monitoring_id: int
    field: str | None
    parameter: str | None
    value_date: date | None
    calculation_result: float | None
    comment_calc: str | None
    metric: str | None
    created_at: datetime


class FactorAnalysisListResponse(ConfBaseModel):
    items: list[FactorAnalysisResponse]


@dataclass
class GetFactorAnalysisDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int | None
    monitoring_version: int | None

    def __call__(self):
        with self.uow_manager as uow:
            factor_analysis_data = uow.factor_analysis.get_factor_analysis_data(
                self.investment_project_id, self.monitoring_version
            )
            pydantic_objs = [
                FactorAnalysisResponse.model_validate(fa) for fa in factor_analysis_data
            ]
            return FactorAnalysisListResponse(items=pydantic_objs)
