from dataclasses import dataclass
from datetime import datetime

from pydantic import field_serializer

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import UserNotFound
from models.camunda.camunda_docs import CamundaDocsModel
from schemas import ConfBaseModel
from schemas.camunda.camunda import CamundaDocsHistoryListResponse
from schemas.camunda.camunda import CamundaDocsHistoryResponse
from schemas.camunda.camunda import CamundaListResponse
from schemas.camunda.camunda import CamundaResponse
from schemas.users.user import UserShortResponse


class DocumentFilesResponse(ConfBaseModel):
    id: int
    actual_uploaded_file_name: str | None
    mask_file_name: str | None
    open_cloud_link: str | None
    created_by: UserShortResponse | None
    updated_by: UserShortResponse | None
    report_id: int
    document_id: int | None
    file_creation_date: datetime | None
    download_file_link: str | None
    responsibles: list[UserShortResponse] | None
    created_at: datetime
    updated_at: datetime

    @field_serializer("file_creation_date")
    def serialize_file_creation_date(self, file_creation_date: datetime, _info):
        if file_creation_date:
            return file_creation_date.strftime("%d.%m.%Y")
        return None


class DocumentFilesListResponse(ConfBaseModel):
    items: list[DocumentFilesResponse] | None


@dataclass
class GetCamundaFilesAssignmentsUseCase:
    uow_manager: SyncUnitOfWorkManager
    email: str | None

    def __call__(self) -> CamundaListResponse:
        with self.uow_manager as uow:
            result_list = uow.camunda.get_camunda_files_assignments(self.email.lower())
            pydantic_objs = [
                CamundaResponse.model_validate(item, from_attributes=True)
                for item in result_list
            ]
            return CamundaListResponse(data=pydantic_objs)


@dataclass
class GetAllCamundaFilesAssignmentsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> CamundaListResponse:
        with self.uow_manager as uow:
            result_list = uow.camunda.get_all_camunda_files_assignments()
            pydantic_objs = [
                CamundaResponse.model_validate(item) for item in result_list
            ]
            return CamundaListResponse(data=pydantic_objs)


@dataclass
class GetDocumentUploadedFilesUseCase:
    uow_manager: SyncUnitOfWorkManager
    document_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uploaded_files = uow.camunda.get_document_uploaded_files(self.document_id)
            pydantic_objs = []
            for item in uploaded_files:
                try:
                    responsibles = [
                        UserShortResponse(
                            id=_id, full_name=uow.users.get_by_id(_id).full_name
                        )
                        for _id in item.responsibles
                    ]
                except TypeError:
                    raise UserNotFound(
                        "Ответственный пользователь не найден в базе данных"
                    )
                pydantic_objs.append(
                    DocumentFilesResponse(
                        id=item.id,
                        actual_uploaded_file_name=item.actual_uploaded_file_name,
                        mask_file_name=item.mask_file_name,
                        open_cloud_link=item.open_cloud_link,
                        created_by=UserShortResponse(
                            id=item.created_by_id,
                            full_name=uow.users.get_by_id(item.created_by_id).full_name,
                        ),
                        updated_by=UserShortResponse(
                            id=item.updated_by_id,
                            full_name=uow.users.get_by_id(item.updated_by_id).full_name,
                        ),
                        report_id=item.report_id,
                        document_id=item.document_id,
                        file_creation_date=item.file_creation_date,
                        download_file_link=item.download_file_link,
                        responsibles=responsibles,
                        created_at=item.created_at,
                        updated_at=item.updated_at,
                    )
                )
            return DocumentFilesListResponse(items=pydantic_objs)


@dataclass
class GetUploadedFilesHistoryUseCase:
    uow_manager: SyncUnitOfWorkManager
    report_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uploaded_files = uow.camunda.get_uploaded_files_history(self.report_id)
            download_file_url = uow.camunda.get_camunda_files_assignment_by_id(
                self.report_id
            ).file_url

        pydantic_objs = self.get_pydantic_objs(uploaded_files, download_file_url)

        return CamundaDocsHistoryListResponse(items=pydantic_objs)

    def get_pydantic_objs(
        self, result_page: list[CamundaDocsModel], download_file_url: str
    ):
        with self.uow_manager as uow:
            pydantic_objs = []
            for item in result_page:
                created_by_fio = uow.users.get_by_id(item.created_by_id).full_name
                updated_by_fio = uow.users.get_by_id(item.updated_by_id).full_name
                pydantic_objs.append(
                    CamundaDocsHistoryResponse(
                        id=item.id,
                        download_file_url=download_file_url,
                        open_file_url=item.open_cloud_link,
                        actual_uploaded_file_name=item.actual_uploaded_file_name,
                        mask_file_name=item.mask_file_name,
                        created_at=item.created_at,
                        updated_at=item.updated_at,
                        created_by=UserShortResponse(
                            id=item.created_by_id,
                            full_name=created_by_fio,
                        ),
                        updated_by=UserShortResponse(
                            id=item.updated_by_id,
                            full_name=updated_by_fio,
                        ),
                    )
                )
        return pydantic_objs
