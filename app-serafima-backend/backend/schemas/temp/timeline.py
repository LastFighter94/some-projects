from datetime import date

from pydantic import computed_field
from pydantic import Field

from schemas import ConfBaseModel
from schemas.temp.monitoring_catalog import MonitoringCatalogResponse


class TimelineResponse(ConfBaseModel):
    id: int
    investment_project_id: int
    monitoring: MonitoringCatalogResponse = Field(default=None, exclude=True)
    date: date | None
    value_long: str | None
    value_short: str | None

    @computed_field(return_type=str)
    @property
    def monitoring_version(self):
        if self.monitoring:
            return self.monitoring.full_name
        return ""


class TimelineListResponse(ConfBaseModel):
    timelines: list[TimelineResponse]


class TimelineDTO(ConfBaseModel):
    investment_project_id: int
    monitoring_id: int
    date: date | None | float
    value_long: str | None | float
    value_short: str | None | float
