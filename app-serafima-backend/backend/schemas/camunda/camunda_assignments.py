from datetime import date

from models.messages_assignments.assignments import CamundaStatus
from schemas import ConfBaseModel


class CamundaAssignmentUpdateForm(ConfBaseModel):
    responsibles: list[str] | None
    title: str
    content: str | None
    control_date: date | None
    is_urgent: bool


class CamundaAssignmentResponse(ConfBaseModel):
    id: int
    business_key: str | None
    owners: list[str] | None
    responsibles: list[str] | None
    title: str
    content: str | None
    control_date: date | None
    task_link: str | None
    is_urgent: bool
    status: CamundaStatus


class CamundaAssignmentsListResponse(ConfBaseModel):
    items: list[CamundaAssignmentResponse]
