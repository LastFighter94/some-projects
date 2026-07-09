from fastapi import APIRouter
from fastapi import Query
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.project_percent import MTODataListResponse
from usecases.project_percent.mto_data_file import GetMTODataUseCase
from usecases.project_percent.mto_data_file import UploadMTODataFileUseCase

router = APIRouter()


@router.post("/upload")
def upload_mto_data_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    upload_mto_data_file = UploadMTODataFileUseCase(
        uow_manager=uow_manager,
        file=file,
    )
    upload_mto_data_file()
    return Response(status_code=200)


@router.get("/", response_model=MTODataListResponse)
def get_mto_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    project_cd: str = Query(
        default="", description="Значение можно передавать частично (like-поиск)"
    ),
    project_name: str = Query(
        default="", description="Значение можно передавать частично (like-поиск)"
    ),
    investment_project_id: int
    | None = Query(
        default=None,
    ),
):
    get_mto_data = GetMTODataUseCase(
        uow_manager,
        project_cd,
        project_name,
        investment_project_id,
    )
    return get_mto_data()
