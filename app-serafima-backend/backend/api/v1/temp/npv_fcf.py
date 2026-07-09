from enum import StrEnum
from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.parser_data import NPVFCFFromFileResponse
from schemas.temp.parser_data import ParserDataFullListResponse
from services.auth_tokens import AuthUser
from services.temp.npv_graph_passport_parser import NPV_FCF
from usecases.temp.graph_passport_un import GetValuesListUseCase
from usecases.temp.npv_fcf import LoadNPVFCFFromFileUseCase

router = APIRouter()


class DataTypeStr(StrEnum):
    NPV = "npv"
    FCF = "fcf"


@router.get("/", response_model=ParserDataFullListResponse)
def get_all_npv_fcf(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
    data_type_name: DataTypeStr | None = None,
):
    parser_type = data_type_name.value if data_type_name else NPV_FCF

    get_all_use_case = GetValuesListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring_version=monitoring_version,
        parser_type=parser_type,
    )
    response_model = get_all_use_case.get_values_base_mode()
    return response_model


@router.post(
    "/loadFromFile/",
    response_model=NPVFCFFromFileResponse,
)
def load_npv_fcf_from_new_xlsx_file(
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
    monitoring_version: str | None = None,
):
    load_npv_fcf_use_case = LoadNPVFCFFromFileUseCase(
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
        monitoring_version=monitoring_version,
    )
    response_model = load_npv_fcf_use_case.parse_npv_new()
    return response_model
