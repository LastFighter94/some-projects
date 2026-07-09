from datetime import datetime

from schemas import ConfBaseModel


class Tasks1cDoDTO(ConfBaseModel):
    author: str | None
    executor: str | None
    delegated_by: str | None
    task_title: str | None
    task_description: str | None
    report: str | None
    deadline: datetime | None
    creation_date: datetime | None
    completion_date: datetime | None
    state: str | None
    link: str | None
    main_task_link: str | None
    organization: str | None
    document_type: str | None
    document_kind: str | None
    project_code: str | None
    is_deleted: bool = False
    investment_project_id: int | None


class Tasks1cDoResponse(ConfBaseModel):
    id: int
    author: str | None
    executor: str | None
    delegated_by: str | None
    task_title: str | None
    task_description: str | None
    report: str | None
    deadline: datetime | None
    creation_date: datetime | None
    completion_date: datetime | None
    state: str | None
    link: str | None
    main_task_link: str | None
    organization: str | None
    document_type: str | None
    document_kind: str | None
    project_code: str | None
    is_deleted: bool = False
    investment_project_id: int | None
    created_at: datetime
    updated_at: datetime


class Tasks1cDoListResponse(ConfBaseModel):
    items: list[Tasks1cDoResponse]
