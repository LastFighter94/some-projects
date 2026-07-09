from datetime import datetime

from enums.news import OperNewsSourceEnum
from schemas import ConfBaseModel


class Tasks1cDO(ConfBaseModel):
    id: int
    source: str | None = "1sdo"
    investment_project_id: int | None
    is_critical: bool = False
    created_at: datetime
    title: str | None
    content: str | None
    source_url: str | None
    assignments_count: int = 0
    message_id: int | None = 0
    assignment_id: int | None = 0


class OperNewsResponse(ConfBaseModel):
    id: int
    source: OperNewsSourceEnum
    invest_project_id: int | None
    is_critical: bool
    created_at: datetime
    title: str | None
    content: str | None
    source_url: str | None
    assignments_count: int
    message_id: int | None
    assignment_id: int | None


class OperNewsDTO(ConfBaseModel):
    primavera_pk: str | None
    source: str
    is_critical: bool
    created_at: datetime | None
    title: str | None
    content: str | None
    source_url: str | None
    invest_project_id: int | None


class OperNewsListResponse(ConfBaseModel):
    oper_news: list[OperNewsResponse]
    tasks_1c_do: list[Tasks1cDO]
