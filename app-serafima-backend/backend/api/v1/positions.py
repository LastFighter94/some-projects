from fastapi import APIRouter
from fastapi import status

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.users.position import PositionCreate
from schemas.users.position import PositionListResponse
from schemas.users.position import PositionResponse
from schemas.users.position import PositionUpdate
from usecases.positions.create_position import CreatePositionUseCase
from usecases.positions.delete_position import DeletePositionUseCase
from usecases.positions.get_positions import GetPositionByIdUseCase
from usecases.positions.get_positions import GetPositionListUseCase
from usecases.positions.update_position import UpdatePositionUseCase

router = APIRouter()


@router.get("/", response_model=PositionListResponse)
def get_all_positions(uow_manager: SyncUnitOfWorkManagerDep):
    get_positions_use_case = GetPositionListUseCase(uow_manager=uow_manager)
    response_model = get_positions_use_case()
    return response_model


@router.get("/{position_id}", response_model=PositionResponse | None)
def get_position_by_id(position_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_position_use_case = GetPositionByIdUseCase(
        uow_manager=uow_manager, position_id=position_id
    )
    response_model = get_position_use_case()
    return response_model


@router.post("/", response_model=PositionResponse)
def create_position(to_create: PositionCreate, uow_manager: SyncUnitOfWorkManagerDep):
    create_position_use_case = CreatePositionUseCase(
        to_create=to_create, uow_manager=uow_manager
    )
    response_model = create_position_use_case()
    return response_model


@router.put("/{position_id}", response_model=PositionResponse)
def update_position(
    position_id: int, to_update: PositionUpdate, uow_manager: SyncUnitOfWorkManagerDep
):
    update_position_use_case = UpdatePositionUseCase(
        position_id=position_id, to_update=to_update, uow_manager=uow_manager
    )
    response_model = update_position_use_case()
    return response_model


@router.delete("/{position_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_position(position_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    delete_position_use_case = DeletePositionUseCase(
        position_id=position_id, uow_manager=uow_manager
    )
    return delete_position_use_case()
