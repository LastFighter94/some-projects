from fastapi import APIRouter
from fastapi import Response
from fastapi import status
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.opex import AdditionalOpexListResponse
from schemas.temp.opex import OpexListResponse
from schemas.temp.opex import OpexMonitoringResponse
from usecases.temp.opex.get_additional_opex import GetAdditionalOpexUseCase
from usecases.temp.opex.get_monitoring import GetOpexMOnitoringUseCase
from usecases.temp.opex.get_opex_items import GetOpexItemsUseCase
from usecases.temp.opex.upload_additional_file import UploadAdditionalOpexFileUseCase
from usecases.temp.opex.upload_opex_file import UploadOpexFileUseCase

router = APIRouter()


@router.get("", response_model=OpexListResponse)
def get_opex(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring: str | None = None,
):
    get_opex_items_use_case = GetOpexItemsUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring,
    )
    response_model = get_opex_items_use_case()
    return response_model


@router.get("/monitoring", response_model=OpexMonitoringResponse)
def get_opex_monitoring(uow_manager: SyncUnitOfWorkManagerDep):
    get_opex_monitoring_use_case = GetOpexMOnitoringUseCase(uow_manager=uow_manager)
    response_model = get_opex_monitoring_use_case()
    return response_model


@router.post("/upload", status_code=status.HTTP_201_CREATED)
def upload_opex_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    upload_opex_file_use_case = UploadOpexFileUseCase(
        uow_manager=uow_manager, file=file
    )
    upload_opex_file_use_case()


@router.post("/upload-additional-opex")
def upload_additional_opex(
    uow_manager: SyncUnitOfWorkManagerDep, file: UploadFile = UploadFile
):
    upload_opex = UploadAdditionalOpexFileUseCase(uow_manager=uow_manager, file=file)
    upload_opex()
    return Response(status_code=200)


@router.get(
    "/additional-opex/{investment_project_id}",
    response_model=AdditionalOpexListResponse,
)
def get_additional_opex(
    uow_manager: SyncUnitOfWorkManagerDep, investment_project_id: int
):
    additional_opex = GetAdditionalOpexUseCase(uow_manager, investment_project_id)
    result = additional_opex()
    return result
