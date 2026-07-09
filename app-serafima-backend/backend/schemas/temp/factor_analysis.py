from datetime import date

from schemas import ConfBaseModel


class FactorAnalysisDTO(ConfBaseModel):
    field: str | None
    parameter: str | None
    value_date: date | None
    calculation_result: float | None
    comment_calc: str | None
    metric: str | None
    investment_project_id: int | None
    monitoring_id: int | None
