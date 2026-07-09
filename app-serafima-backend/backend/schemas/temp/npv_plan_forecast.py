from datetime import datetime

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProject


class NPVPlanForecastBaseData(ConfBaseModel):
    year: int
    product: str
    npv_approv: float | None = None
    npv_accum: float | None = None
    npv_approv_burn: float | None = None
    npv_approv_accum_burn: float | None = None
    npv_forecast: float | None = None
    npv_accum_forecast: float | None = None
    npv_forecast_burn: float | None = None
    npv_accum_forecast_burn: float | None = None
    investment_project: InvestmentProject


class NPVPlanForecastUpsert(NPVPlanForecastBaseData):
    pass


class NPVPlanForecastResponse(ConfBaseModel):
    created_at: datetime
    year: int
    product_type: str
    npv_approv: float | None = None
    npv_accum: float | None = None
    npv_approv_burn: float | None = None
    npv_approv_accum_burn: float | None = None
    npv_forecast: float | None = None
    npv_accum_forecast: float | None = None
    npv_forecast_burn: float | None = None
    npv_accum_forecast_burn: float | None = None
    investment_project: InvestmentProject
    id: int


class NPVPlanForecastListResponse(ConfBaseModel):
    npv_data: list[NPVPlanForecastResponse]


class NPVPlanForecastFromFileResponse(ConfBaseModel):
    message: list[str] = []
