from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from services.auth_tokens import AuthUser
from usecases.temp.upload_npv import UploadNPVFactorUseCase

router = APIRouter()


@router.post("")
def upload_npv_factor(
    uow_manager: SyncUnitOfWorkManagerDep,
    current_user: Annotated[AuthUser, Depends(get_current_user)],
    file: UploadFile = UploadFile,
):
    upload_file_use_case = UploadNPVFactorUseCase(uow_manager, current_user, file)
    upload_file_use_case()
    return Response(status_code=200)
