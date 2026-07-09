from datetime import datetime

from fastapi import UploadFile

from schemas import ConfBaseModel


class Message(ConfBaseModel):
    id: int
    recipient: str | list[str]
    title: str | None = None
    message: str


class MessageFileUpload(ConfBaseModel):
    file_name: str


class MessageUpdate(ConfBaseModel):
    recipient: list[str]
    title: str | None = None
    message: str | None = None


class MessageCount(ConfBaseModel):
    count: int


class MessageResponse(ConfBaseModel):
    id: int
    recipient: list
    title: str | None = None
    message: str | None
    created_by: str
    created_at: datetime
    updated_at: datetime
    file_name: str | None = None
    file_path: str | None = None
    is_urgent: bool | None = False
    assignments_count: int = 0


class MessageWithUserFIOResponse(MessageResponse):
    recipient_str: list
    created_by_str: str


class MessageListResponse(ConfBaseModel):
    messages: list[MessageResponse]


class MessageWithUserFIOListResponse(ConfBaseModel):
    messages: list[MessageWithUserFIOResponse]


class CreateProjectMessageForm(ConfBaseModel):
    project_code: str
    mvz_code: str
    recipient: str | list[str]
    title: str | None = None
    message: str | None
    is_urgent: bool = False
    file: UploadFile | None = None
    parent_message_id: int | None = None


class CreateInvestProjectMessageForm(ConfBaseModel):
    recipient: str | list[str]
    title: str | None = None
    message: str | None
    invest_project_id: int
    is_urgent: bool = False
    file: UploadFile | None = None
    parent_message_id: int | None = None


class CreateOperationMessageForm(ConfBaseModel):
    project_code: str
    mvz_code: str
    gant_operation_id: int
    operation_name: str
    recipient: str | list[str]
    title: str | None = None
    message: str | None
    is_urgent: bool = False
    file: UploadFile | None = None
    parent_message_id: int | None = None


class CreateResponseToMessageForm(ConfBaseModel):
    parent_message_id: int
    recipient: str | list[str]
    title: str | None = None
    message: str | None
    is_urgent: bool = False
    file: UploadFile | None = None


class MessageDTO(ConfBaseModel):
    recipient: str | list[str]
    title: str | None = None
    message: str | None = None
    operation_id: int | None = None
    created_by: str
    created_at: datetime
    updated_at: datetime
    file_name: str | None = None
    file_path: str | None = None
    is_urgent: bool | None = False
