from fastapi import APIRouter
from fastapi import Query
from fastapi import Response

from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.total_production import OilProductionEnum
from schemas.temp.total_production import TotalProductionListResponse
from usecases.total_production.get_subsoil_total_production import (
    GetSubsoilTotalProductionUseCase,
)
from usecases.total_production.get_total_production import GetTotalProductionUseCase
from usecases.total_production.upload_total_production import (
    DownloadTotalProductionUseCase,
)

router = APIRouter()


@router.post("")
def upload_total_production(
    uow_manager: SyncUnitOfWorkManagerDep, ods_session: SyncODSSessionDep
):
    gaze_water = DownloadTotalProductionUseCase(uow_manager, ods_session)
    gaze_water()
    return Response(status_code=200)


@router.get("/{investment_project_id}", response_model=TotalProductionListResponse)
def total_production(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str,
    start_date: str = Query(
        default="",
        description="Дата начала в формате MM-YYYY",
    ),
    end_date: str = Query(
        default="",
        description="Дата окончания в формате MM-YYYY",
    ),
    category: OilProductionEnum = Query(
        default=OilProductionEnum.GAS_PRODUCTION,
        description="Категория продукции (gas_production, gas_injection, water_injection)",
    ),
    order: str = Query(
        default="asc", description="Тип сортировки (desc, asc). По-умолчанию asc"
    ),
):
    gaze_water = GetTotalProductionUseCase(
        uow_manager,
        investment_project_id,
        category,
        monitoring_version,
        order,
        start_date,
        end_date,
    )
    return gaze_water()


@router.get("/subsoil/{investment_project}")
def get_subsoil_total_production(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project: int,
    monitoring_version: str,
    start_date: str = Query(
        default="",
        description="Дата начала в формате MM-YYYY",
    ),
    end_date: str = Query(
        default="",
        description="Дата окончания в формате MM-YYYY",
    ),
    category: OilProductionEnum = Query(
        default=OilProductionEnum.GAS_PRODUCTION,
        description="Категория продукции (gas_production, gas_injection, water_injection)",
    ),
    order: str = Query(
        default="asc", description="Тип сортировки (desc, asc). По-умолчанию asc"
    ),
):
    subsoil_total_production = GetSubsoilTotalProductionUseCase(
        uow_manager,
        investment_project,
        category,
        monitoring_version,
        order,
        start_date,
        end_date,
    )
    return subsoil_total_production()
