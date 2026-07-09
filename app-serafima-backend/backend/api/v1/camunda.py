from typing import Annotated

from fastapi import APIRouter
from fastapi import Form
from fastapi import Query
from fastapi import Request
from fastapi import Response
from fastapi import UploadFile
from fastapi.params import Depends
from starlette.responses import FileResponse

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.news import NewsSourceTypeEnum
from schemas.camunda.camunda import CamundaHandlerForm
from schemas.camunda.camunda import CamundaListResponse
from schemas.camunda.camunda_assignments import CamundaAssignmentsListResponse
from schemas.camunda.camunda_assignments import CamundaAssignmentUpdateForm
from schemas.messages_assignments.assignment import CreateInvestProjectAssignment
from schemas.messages_assignments.assignment import CreateMessageAssignment
from schemas.messages_assignments.assignment import CreateOperationAssignment
from schemas.messages_assignments.assignment import CreateProjectAssignment
from services.auth_tokens import AuthUser
from usecases.camunda.create_camunda_assignment import CreateCamundaAssignmentUseCase
from usecases.camunda.download_camunda_file import DownloadCamundaFileUseCase
from usecases.camunda.download_camunda_file import GetDownloadFilesNames
from usecases.camunda.get_camunda_assignments import GetAllCamundaAssignmentsUseCase
from usecases.camunda.get_camunda_assignments import GetAssignmentStatusUseCase
from usecases.camunda.get_camunda_assignments import GetCamundaAssignmentsByEmailUseCase
from usecases.camunda.get_camunda_assignments import GetCamundaAssignmentsByIdUseCase
from usecases.camunda.get_camunda_files_assignments import (
    GetAllCamundaFilesAssignmentsUseCase,
)
from usecases.camunda.get_camunda_files_assignments import (
    GetCamundaFilesAssignmentsUseCase,
)
from usecases.camunda.get_camunda_files_assignments import (
    GetDocumentUploadedFilesUseCase,
)
from usecases.camunda.get_camunda_files_assignments import (
    GetUploadedFilesHistoryUseCase,
)
from usecases.camunda.update_camunda_assignment import FinishCamundaAssignmentUseCase
from usecases.camunda.update_camunda_assignment import UpdateCamundaAssignmentUseCase
from usecases.camunda.update_cloud_links import UpdateOpenLinksUseCase
from usecases.camunda.upload_camunda_file import UploadCamundaFileUseCase
from usecases.camunda.upload_camunda_files_assignment import (
    UploadCamundaAssignmentUseCase,
)

router = APIRouter()


@router.get("/camunda_files_assignments", response_model=CamundaListResponse)
def get_camunda_files_assignments(
    uow_manager: SyncUnitOfWorkManagerDep, email: str | None = None
):
    get_camunda_assignments_use_case = GetCamundaFilesAssignmentsUseCase(
        uow_manager, email
    )
    result = get_camunda_assignments_use_case()
    return result


@router.get("/all_camunda_files_assignments")
def get_all_camunda_files_assignments(uow_manager: SyncUnitOfWorkManagerDep):
    get_camunda_assignments_use_case = GetAllCamundaFilesAssignmentsUseCase(uow_manager)
    result = get_camunda_assignments_use_case()
    return result


@router.post("/camunda_handler")
def camunda_handler(
    uow_manager: SyncUnitOfWorkManagerDep,
    creation_data: CamundaHandlerForm = Annotated[
        CamundaHandlerForm, Form(media_type="application/json")
    ],
):
    camunda_handler_use_case = UploadCamundaAssignmentUseCase(
        uow_manager, creation_data
    )
    camunda_handler_use_case()
    return Response(status_code=200)


@router.post("/upload")
def upload_camunda_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    camunda_id: str,
    files: list[UploadFile],
    request: Request,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    host = request.headers.get("referer")
    upload_camunda_assignment_use_case = UploadCamundaFileUseCase(
        uow_manager, camunda_id, files, host, user
    )
    result_code = upload_camunda_assignment_use_case()
    return result_code


@router.get("/download")
def download_camunda_file(
    uow_manager: SyncUnitOfWorkManagerDep, camunda_local_id: int, file_name: str
):
    export_file_use_case = DownloadCamundaFileUseCase(
        uow_manager=uow_manager, camunda_local_id=camunda_local_id, file_name=file_name
    )
    result = export_file_use_case()
    return FileResponse(
        path=result.file_path,
        filename=result.file_name,
        media_type="multipart/form-data",
    )


@router.get("/download_filenames")
def get_files_to_download(uow_manager: SyncUnitOfWorkManagerDep, camunda_local_id: int):
    filenames_use_case = GetDownloadFilesNames(uow_manager, camunda_local_id)
    result = filenames_use_case()
    return result


@router.post("/create_camunda_assignment/project")
def create_camunda_assignment_from_project(
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    request: Request,
    creation_data: Annotated[
        CreateProjectAssignment, Form(media_type="multipart/form-data")
    ],
):
    if isinstance(creation_data.file, str):
        creation_data.file = None
    create_camunda_assignment_use_case = CreateCamundaAssignmentUseCase(
        uow_manager,
        creation_data,
        user,
        request,
        file=getattr(creation_data, "file"),
    )
    result = create_camunda_assignment_use_case()
    return result


@router.post("/create_camunda_assignment/message")
def create_camunda_assignment_from_message(
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    request: Request,
    creation_data: Annotated[
        CreateMessageAssignment, Form(media_type="multipart/form-data")
    ],
):
    if isinstance(creation_data.file, str):
        creation_data.file = None
    create_camunda_assignment_use_case = CreateCamundaAssignmentUseCase(
        uow_manager,
        creation_data,
        user,
        request,
        file=getattr(creation_data, "file"),
    )
    result = create_camunda_assignment_use_case()
    return result


@router.post("/create_camunda_assignment/operation")
def create_camunda_assignment_from_operation(
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    request: Request,
    creation_data: Annotated[
        CreateOperationAssignment, Form(media_type="multipart/form-data")
    ],
):
    if isinstance(creation_data.file, str):
        creation_data.file = None
    create_camunda_assignment_use_case = CreateCamundaAssignmentUseCase(
        uow_manager,
        creation_data,
        user,
        request,
        file=getattr(creation_data, "file"),
    )
    result = create_camunda_assignment_use_case()
    return result


@router.post("/create_camunda_assignment/investment_project")
def create_camunda_assignment_from_investment_project(
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    request: Request,
    creation_data: Annotated[
        CreateInvestProjectAssignment, Form(media_type="multipart/form-data")
    ],
    source_type: NewsSourceTypeEnum = Query(default=None),
):
    if isinstance(creation_data.file, str):
        creation_data.file = None
    create_camunda_assignment_use_case = CreateCamundaAssignmentUseCase(
        uow_manager,
        creation_data,
        user,
        request,
        source_type,
        file=getattr(creation_data, "file"),
    )
    result = create_camunda_assignment_use_case()
    return result


@router.get("/get_camunda_assignments", response_model=CamundaAssignmentsListResponse)
def get_all_camunda_assignments(
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_camunda_assignments_use_case = GetAllCamundaAssignmentsUseCase(uow_manager)
    result = get_camunda_assignments_use_case()
    return result


@router.get("/get_camunda_assignment/{assignment_id}")
def get_camunda_assignment(
    uow_manager: SyncUnitOfWorkManagerDep,
    assignment_id: int,
):
    get_camunda_assignments_use_case = GetCamundaAssignmentsByIdUseCase(
        uow_manager, assignment_id
    )
    result = get_camunda_assignments_use_case()
    return result


@router.patch("/update_camunda_assignment/{camunda_assignment_id}")
def update_camunda_assignment(
    uow_manager: SyncUnitOfWorkManagerDep,
    camunda_assignment_id: int,
    update_data: CamundaAssignmentUpdateForm = Annotated[
        CamundaAssignmentUpdateForm, Form(media_type="application/json")
    ],
):
    update_camunda_assignment_use_case = UpdateCamundaAssignmentUseCase(
        uow_manager, camunda_assignment_id, update_data
    )
    result = update_camunda_assignment_use_case()
    return result


@router.post("/finish_camunda_assignment/{camunda_assignment_id}")
def finish_camunda_assignment(
    uow_manager: SyncUnitOfWorkManagerDep, camunda_assignment_id: int
):
    finish_camunda_assignment_use_case = FinishCamundaAssignmentUseCase(
        uow_manager, camunda_assignment_id
    )
    finish_camunda_assignment_use_case()
    return Response(status_code=200)


@router.get("/get_assignment_status/{camunda_business_key}")
def get_assignment_status(
    uow_manager: SyncUnitOfWorkManagerDep, camunda_business_key: str
):
    get_assignment_status_use_case = GetAssignmentStatusUseCase(
        uow_manager, camunda_business_key
    )
    result = get_assignment_status_use_case()
    return result


@router.get("/get_assignments_by_email", response_model=CamundaAssignmentsListResponse)
def get_assignments_by_email(uow_manager: SyncUnitOfWorkManagerDep, email: str):
    get_camunda_assignments_use_case = GetCamundaAssignmentsByEmailUseCase(
        uow_manager, email
    )
    result = get_camunda_assignments_use_case()
    return result


@router.get("/uploaded_files_by_document_id/{document_id}")
def get_document_uploaded_files(
    uow_manager: SyncUnitOfWorkManagerDep,
    document_id: int,
):
    get_camunda_assignments_use_case = GetDocumentUploadedFilesUseCase(
        uow_manager, document_id
    )
    result = get_camunda_assignments_use_case()
    return result


@router.get("/uploaded_files_history/{report_id}")
def get_uploaded_files_history(
    uow_manager: SyncUnitOfWorkManagerDep,
    report_id: int,
):
    get_uploaded_files_history_use_case = GetUploadedFilesHistoryUseCase(
        uow_manager, report_id
    )
    result = get_uploaded_files_history_use_case()
    return result


@router.post("/update_open_links")
def update_open_links(uow_manager: SyncUnitOfWorkManagerDep, file: UploadFile):
    update_open_links_use_case = UpdateOpenLinksUseCase(uow_manager, file)
    result = update_open_links_use_case()
    return result
