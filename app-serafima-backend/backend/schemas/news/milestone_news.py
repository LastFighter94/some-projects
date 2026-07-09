from datetime import datetime

from schemas import ConfBaseModel


class MilestoneNewsResponse(ConfBaseModel):
    id: int
    operation_id: str | None
    project_code: str | None
    created_at: datetime | None
    name: str | None
    reason: str | None
    priority: str | None
    responsibility: list[str] | None
    invest_project_id: int | None
    message_id: int | None
    assignments_count: int | None


class MilestoneNewsListResponse(ConfBaseModel):
    milestone_news: list[MilestoneNewsResponse]


class MilestoneNewsDTO(ConfBaseModel):
    primavera_pk: str
    operation_id: str | None
    project_code: str | None
    created_at: datetime | None
    name: str | None
    reason: str | None
    priority: str | None
    responsibility: str | list[str] | None
    invest_project_id: int | None
