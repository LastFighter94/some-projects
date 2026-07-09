from fastapi import APIRouter
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.temp.upload_land_allotment import UploadLandAllotmentUseCase

router = APIRouter()


@router.post("/upload")
def upload_land_allotment(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    upload_file_use_case = UploadLandAllotmentUseCase(uow_manager, file)
    upload_file_use_case()
    return Response(status_code=200)
