from fastapi import APIRouter
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.temp.upload_capex import UploadCapexFileUseCase

router = APIRouter()


@router.post("/upload")
def upload_pir_smr_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    capex_use_case = UploadCapexFileUseCase(
        uow_manager=uow_manager,
        file=file,
    )
    capex_use_case()
    return Response(status_code=200)
