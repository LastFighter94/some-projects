from fastapi import APIRouter
from fastapi import Query
from fastapi import Response

from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.monitoring_category import MonitoringCatalogCategoryEnum
from schemas.temp.monitoring_catalog import MonitoringCatalogCreate
from schemas.temp.monitoring_catalog import MonitoringCatalogListResponse
from schemas.temp.monitoring_catalog import MonitoringCatalogResponse
from usecases.temp.monitoring_catalog import CreateMonitoringCatalogUseCase
from usecases.temp.monitoring_catalog import DeleteMonitoringCatalogUseCase
from usecases.temp.monitoring_catalog import ListMonitoringCatalogUseCase


router = APIRouter()


@router.get("", response_model=MonitoringCatalogListResponse)
def get_all_values(
    uow_manager: SyncUnitOfWorkManagerDep,
    category: MonitoringCatalogCategoryEnum = Query(
        default=MonitoringCatalogCategoryEnum.TM_MONITORING,
        description="Категория мониторинга",
    ),
):
    get_all_use_case = ListMonitoringCatalogUseCase(uow_manager, category)
    response_model = get_all_use_case()
    return response_model


@router.post("", response_model=MonitoringCatalogResponse)
def create_data(
    to_create: MonitoringCatalogCreate,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    create_use_case = CreateMonitoringCatalogUseCase(
        to_create=to_create, uow_manager=uow_manager
    )
    response_model = create_use_case()
    return response_model


@router.delete(
    "/{data_id}",
)
def delete_data(
    data_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    delete_use_case = DeleteMonitoringCatalogUseCase(
        data_id=data_id,
        uow_manager=uow_manager,
    )
    delete_use_case()
    return Response(status_code=204)
