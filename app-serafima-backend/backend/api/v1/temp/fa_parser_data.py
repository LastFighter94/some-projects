from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from auth.check_permissions import CheckPermissions
from schemas.temp.fa_parser_data import FAParserDataListResponse
from services.auth_tokens import AuthUser
from usecases.temp.fa_parser_data.get_fa_parser_data import GetFAParserDataUseCase
from usecases.temp.fa_parser_data.upload_fa_parser_data import UploadFAParserDataUseCase

router = APIRouter()


@router.post("", dependencies=[Depends(CheckPermissions("fa_file_upload"))])
def upload_fa_parser_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
    file: UploadFile = UploadFile,
):
    upload_fa_parser_data_use_case = UploadFAParserDataUseCase(uow_manager, file, user)
    upload_fa_parser_data_use_case()
    return Response(status_code=200)


@router.get("/{endpoint_code}", response_model=FAParserDataListResponse)
def get_fa_parser_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    endpoint_code: str | None,
    investment_project_id: int | None,
    monitoring_id: int | None,
):
    get_fa_parser_data_use_case = GetFAParserDataUseCase(
        uow_manager, endpoint_code, investment_project_id, monitoring_id
    )
    parser_data_list = get_fa_parser_data_use_case()
    return parser_data_list
