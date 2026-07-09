from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.grr import GRRFromFileResponse
from schemas.temp.grr import GRRListResponse
from services.auth_tokens import AuthUser
from usecases.temp.grr import GetGRRListUseCase
from usecases.temp.grr import LoadGRRDataFromFileUseCase

router = APIRouter()


@router.get(
    "/investmentProject",
    response_model=GRRListResponse,
)
def get_all_grr(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int | None = None,
    monitoring_name: str | None = None,
):
    get_grr_use_case = GetGRRListUseCase(
        investment_project_id=investment_project_id,
        monitoring_name=monitoring_name,
        uow_manager=uow_manager,
    )
    response_model = get_grr_use_case()
    return response_model


@router.post(
    "/loadFromFile",
    response_model=GRRFromFileResponse,
)
def load_grr_from_xlsx_file(
    monitoring_name: str,
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
):
    load_grr_use_case = LoadGRRDataFromFileUseCase(
        file=file,
        monitoring_name=monitoring_name,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = load_grr_use_case()
    return response_model
