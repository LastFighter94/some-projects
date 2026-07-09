from datetime import date
from datetime import datetime

from pydantic import computed_field
from pydantic import field_serializer

from schemas import ConfBaseModel
from schemas.df.df_data import COLOR_STATUS_TYPE
from schemas.df.df_data import DFDocumentDataResponse
from schemas.users.user import UserShortResponse


class CamundaDocsDTO(ConfBaseModel):
    actual_uploaded_file_name: str | None
    mask_file_name: str | None
    open_cloud_link: str | None
    created_by_id: int | None
    updated_by_id: int | None
    report_id: int
    document_id: int | None
    file_creation_date: datetime | None
    download_file_link: str | None
    responsibles: list[int] | None
    download_file_name: str | None


class CamundaDocsResponse(ConfBaseModel):
    id: int
    actual_uploaded_file_name: str | None
    mask_file_name: str | None
    open_cloud_link: str | None
    created_by_id: int | None
    updated_by_id: int | None
    report_id: int
    document_id: int | None
    file_creation_date: datetime | None
    download_file_link: str | None
    responsibles: list[int] | None
    created_at: datetime
    updated_at: datetime
    download_file_name: str | None


class CamundaDocsListResponse(ConfBaseModel):
    items: list[CamundaDocsResponse]


class CamundaResponse(ConfBaseModel):
    id: int
    camunda_id: str
    title: str | None
    content: str | None
    responsibles: list[str] | None
    file_name: str | None
    owners: list[str] | None
    file_path: str | None
    file_url: str | None
    document_id: int | None
    completion_date: date | None
    file_creation_date: datetime | None
    actual_uploaded_file_names_list: list[str] | None
    is_uploaded: bool
    is_deleted: bool
    camunda_docs: list[CamundaDocsResponse] | None

    @field_serializer("completion_date")
    def serialize_completion_date(self, completion_date: str, _info):
        if completion_date:
            return completion_date.strftime("%d.%m.%Y")
        return None

    @field_serializer("file_creation_date")
    def serialize_file_creation_date(self, file_creation_date: datetime, _info):
        if file_creation_date:
            return file_creation_date.strftime("%d.%m.%Y")
        return None


class CamundaCalendarResponse(ConfBaseModel):
    id: int
    title: str | None
    content: str | None
    responsibles: list[str] | None
    owners: list[str] | None
    completion_date: date | None
    actual_uploaded_file_names_list: list[str] | None
    file_url: str | None
    file_name: str | None
    file_creation_date: str | datetime | None
    plan_document: DFDocumentDataResponse | None
    is_deleted: bool
    document_id: int | None
    camunda_docs: list[CamundaDocsResponse] | None

    @computed_field(return_type=list | None)
    @property
    def plan_responsible_users(self):
        if self.plan_document:
            return self.plan_document.responsible_users
        return None

    @field_serializer("completion_date")
    def serialize_completion_date(self, completion_date: str, _info):
        if completion_date:
            return completion_date.strftime("%d.%m.%Y")
        return None

    @field_serializer("file_creation_date")
    def serialize_file_creation_date(self, file_creation_date: str, _info):
        if file_creation_date:
            if isinstance(file_creation_date, str):
                to_date = datetime.strptime(file_creation_date, "%Y-%m-%d")
            else:
                to_date = file_creation_date
            return to_date.strftime("%d.%m.%Y")
        return None

    @computed_field(return_type=str)
    @property
    def color_status(self):
        file_creation_date = (
            self.file_creation_date.date() if self.file_creation_date else None
        )
        current_date = self.plan_document.current_date if self.plan_document else None
        if file_creation_date and current_date and current_date >= file_creation_date:
            return COLOR_STATUS_TYPE.COMPLETED.value
        if file_creation_date and current_date and current_date < file_creation_date:
            return COLOR_STATUS_TYPE.FUCKUP.value
        if self.plan_document and not file_creation_date:
            return COLOR_STATUS_TYPE.NOT_COMPLETED.value
        if not file_creation_date:
            return COLOR_STATUS_TYPE.FUCKUP.value
        return COLOR_STATUS_TYPE.UNKNOW.value


class CamundaCalendarListResponse(ConfBaseModel):
    data: list[CamundaCalendarResponse]


class CamundaListResponse(ConfBaseModel):
    data: list[CamundaResponse]


class CamundaHandlerForm(ConfBaseModel):
    camunda_id: str
    title: str | None
    content: str | None
    responsibles: str | None
    owners: str | None
    file_name: str | None
    file_path: str | None
    completion_date: str | None
    document_id: int | None


class CamundaFileResponse(ConfBaseModel):
    file_name: str | None
    file_path: str | None


class CamundaDocsHistoryResponse(ConfBaseModel):
    id: int
    download_file_url: str | None
    open_file_url: str | None
    actual_uploaded_file_name: str | None
    mask_file_name: str | None
    created_at: datetime
    updated_at: datetime
    created_by: UserShortResponse | None
    updated_by: UserShortResponse | None


class CamundaDocsHistoryListResponse(ConfBaseModel):
    items: list[CamundaDocsHistoryResponse]
