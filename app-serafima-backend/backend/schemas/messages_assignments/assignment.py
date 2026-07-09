from datetime import date
from datetime import datetime

from fastapi import UploadFile

from models.messages_assignments.assignments import CamundaStatus
from schemas import ConfBaseModel


class Assignment(ConfBaseModel):
    title: str
    content: str | None
    responsibles: list[str] | None
    control_date: date | None
    is_urgent: bool = False
    file: list[UploadFile] | None | str = None


class AssignmentResponse(Assignment):
    id: int
    message_id: int | None
    business_key: str | None
    file_url: str | None
    owners: list[str] | None
    deligated_to: str | None
    commentary: str | None
    task_link: str | None
    created_at: datetime
    status: CamundaStatus | str


class AssignmentWithFIOResponse(AssignmentResponse):
    created_by_fio: str = ""


class AssignmentListResponse(ConfBaseModel):
    assignments: list[AssignmentResponse]


class AssignmentWithFIOListResponse(ConfBaseModel):
    assignments: list[AssignmentWithFIOResponse]


class AssignmentsCount(ConfBaseModel):
    count: int


class CreateMessageAssignment(Assignment):
    message_id: int


class CreateOperationAssignment(Assignment):
    gant_operation_id: int
    project_code: str
    mvz_code: str
    operation_name: str


class CreateProjectAssignment(Assignment):
    project_code: str
    mvz_code: str


class CreateInvestProjectAssignment(Assignment):
    invest_project_id: int


class CreateCamundaAssignmentDTO(ConfBaseModel):
    business_key: str
    title: str
    content: str | None
    responsibles: list[str] | None
    owners: list[str] | None
    control_date: date | None
    is_urgent: bool
    operation_id: int | None
    status: str


class SendAssignmentToCamunda(ConfBaseModel):
    business_key: str
    owners_names: str | None
    owners_emails: str | None
    responsibles_names: str | None
    responsibles_emails: str | None
    task_subject: str | None
    task_text: str | None
    due_date: str | None
    task_link: str | None = None
    priority: bool
