from fastapi import APIRouter
from fastapi import Query
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.gas_production import GasProductionListResponse
from usecases.temp.gas_production.get_gas_production import GetGasProductionListUseCase
from usecases.temp.gas_production.upload_gas_production import (
    UploadGasProductionUseCase,
)

router = APIRouter()


@router.get("/{investment_project_id}", response_model=GasProductionListResponse)
def get_all_gas_production(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring: str = Query(
        default="",
        description="Название мониторинга в формате '2024 ТМ-11'",
    ),
):
    get_all_use_case = GetGasProductionListUseCase(
        uow_manager=uow_manager,
        investment_project_id=investment_project_id,
        monitoring=monitoring,
    )
    response_model = get_all_use_case()
    return response_model


@router.post("/upload")
def upload_file(uow_manager: SyncUnitOfWorkManagerDep, file: UploadFile = UploadFile):
    upload_gas_production_use_case = UploadGasProductionUseCase(uow_manager, file)
    upload_gas_production_use_case()
    return Response(status_code=200)
