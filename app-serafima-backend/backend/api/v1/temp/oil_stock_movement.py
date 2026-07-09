from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from enums.oil_stock import OilStockCategoryEnum
from schemas.temp.oil_stock_movement import OilStockMovementFromFileResponse
from schemas.temp.oil_stock_movement import OilStockMovementListResponse
from schemas.temp.oil_stock_movement import OilStockMovementResponse
from services.auth_tokens import AuthUser
from usecases.temp.oil_stock_movement import GetOilStockMovementByIdUseCase
from usecases.temp.oil_stock_movement import GetOilStockMovementListUseCase
from usecases.temp.oil_stock_movement import LoadOSMDataFromFileUseCase

router = APIRouter()


@router.get("/", response_model=OilStockMovementListResponse)
def get_all_oil_stock_movement(
    uow_manager: SyncUnitOfWorkManagerDep,
    start_date: str = Query(
        default="",
        description="Дата начала в формате MM-YYYY",
    ),
    end_date: str = Query(
        default="",
        description="Дата окончания в формате MM-YYYY",
    ),
    order: str = Query(
        default="asc",
        description="Тип сортировки (desc, asc). По-умолчанию asc",
    ),
    category: OilStockCategoryEnum = Query(
        OilStockCategoryEnum.OIL,
    ),
    investment_project_id: int | None = None,
):
    get_oil_stock_movement_use_case = GetOilStockMovementListUseCase(
        uow_manager=uow_manager,
        category=category,
        order=order,
        start_date=start_date,
        end_date=end_date,
        investment_project_id=investment_project_id,
    )
    response_model = get_oil_stock_movement_use_case()
    return response_model


@router.get("/{osm_id}", response_model=OilStockMovementResponse | None)
def get_oil_stock_movement_by_id(osm_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_oil_stock_movement_use_case = GetOilStockMovementByIdUseCase(
        uow_manager=uow_manager, osm_id=osm_id
    )
    response_model = get_oil_stock_movement_use_case()
    return response_model


@router.post(
    "/loadFromFile/",
    response_model=OilStockMovementFromFileResponse,
)
def load_osm_data_from_xlsx_file(
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
):
    load_osm_data_use_case = LoadOSMDataFromFileUseCase(
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = load_osm_data_use_case()
    return response_model
