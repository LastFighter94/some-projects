from fastapi import APIRouter
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.project_percent.upload_pir_smr_file import UploadPirSmrFileUseCase
from usecases.project_percent.upload_temporary_solutions_file import (
    TemporarySolutionsFileUseCase,
)

router = APIRouter()


@router.post("/temporary-solutions/upload")
def upload_temporary_solutions_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    temporary_solutions_use_case = TemporarySolutionsFileUseCase(
        uow_manager=uow_manager,
        file=file,
    )
    temporary_solutions_use_case()
    return Response(status_code=200)


@router.post("/pir-smr/upload")
def upload_pir_smr_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
):
    pir_smr_use_case = UploadPirSmrFileUseCase(
        uow_manager=uow_manager,
        file=file,
    )
    pir_smr_use_case()
    return Response(status_code=200)
