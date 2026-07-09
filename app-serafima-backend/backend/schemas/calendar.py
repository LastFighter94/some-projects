from datetime import date

from pydantic import field_serializer

from schemas import ConfBaseModel
from schemas.camunda.camunda import CamundaCalendarResponse
from schemas.df.df_data import DFCatalogResponse
from schemas.df.df_data import DFDocumentDataResponse
from schemas.df.df_data import DFPlanDataResponse


class CalendarDataResponse(ConfBaseModel):
    id: int
    description: str | None
    current_date: date

    df_catalogs: list[DFCatalogResponse]
    df_plan_catalogs: list[DFPlanDataResponse]
    camunda_reports: list[CamundaCalendarResponse]
    plan_reports: list[DFDocumentDataResponse]

    @field_serializer("current_date")
    def serialize_current_date(self, current_date: date, _info):
        if current_date:
            return current_date.strftime("%d.%m.%Y")
        return None
