from datetime import date

from fastapi import Query
from fastapi.exceptions import RequestValidationError
from pydantic import Field
from pydantic import model_validator

from schemas import ConfBaseModel


class GantTreeNode(ConfBaseModel):
    id: int
    parent_id: int | None = None
    started_plan: date | None = None
    finished_plan: date | None = None
    started_fact: date | None = None
    finished_fact: date | None = None
    level: int
    project_code: str | None = None
    mvz_code: str | None = None
    monitoring: str | None = None
    operation_name: str | None = None
    started_predict: date | None = None
    finished_predict: date | None = None
    is_key_milestone: bool | None = None
    is_control_milestone: bool | None = None
    start_period: int | None = None
    has_levels_below_plan_deviations: bool | None = None


class GantListResponse(ConfBaseModel):
    gantt_items: list[GantTreeNode]


class GantListWithMetadata(ConfBaseModel):
    gantt_items: list[GantTreeNode]
    metadata: dict


class MonitoringVersionsResponse(ConfBaseModel):
    monitoring_versions: list[str]


class GanttTreeParams(ConfBaseModel):
    invest_project_id: int | None = Field(Query(None))
    project_code: str | None = Field(Query(None))
    mvz_code: str | None = Field(Query(None))
    monitoring: str | None = Field(Query(None))
    max_level: int | None = Field(Query(None))
    node_id: int | None = Field(Query(None))
    comparison_monitoring: str | None = Field(Query(None))

    @model_validator(mode="after")
    def check_invest_project_or_project_codes(self):
        if (
            self.invest_project_id is None
            and (self.project_code is None or self.mvz_code is None)
            and self.node_id is None
        ):
            raise RequestValidationError(
                "Must be either the invest_project, project codes, or node identifier"
            )

        return self
