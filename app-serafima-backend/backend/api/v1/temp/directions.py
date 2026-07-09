from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Response

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.direction import DirectionForm
from schemas.temp.direction import DirectionListResponse
from schemas.users.user import AuthUser
from usecases.temp.directions.create_direction import (
    CreateDirectionUseCase,
)
from usecases.temp.directions.delete_direction import (
    DeleteDirectionUseCase,
)
from usecases.temp.directions.get_direction import GetDirectionsUseCase
from usecases.temp.directions.update_direction import (
    UpdateDirectionUseCase,
)

router = APIRouter()


@router.post("")
def create_direction(
    uow_manager: SyncUnitOfWorkManagerDep,
    creation_data: DirectionForm,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    direction_use_case = CreateDirectionUseCase(uow_manager, creation_data, user)
    direction = direction_use_case()
    return direction


@router.get("", response_model=DirectionListResponse)
def get_directions(uow_manager: SyncUnitOfWorkManagerDep):
    directions_use_case = GetDirectionsUseCase(uow_manager)
    result = directions_use_case()
    return result


@router.delete("/{direction_id}")
def delete_direction(uow_manager: SyncUnitOfWorkManagerDep, direction_id: int):
    delete_direction_use_case = DeleteDirectionUseCase(uow_manager, direction_id)
    delete_direction_use_case()
    return Response(status_code=200)


@router.put("/{direction_id}")
def update_direction(
    uow_manager: SyncUnitOfWorkManagerDep,
    direction_id: int,
    update_data: DirectionForm,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    update_direction_use_case = UpdateDirectionUseCase(
        uow_manager, direction_id, update_data, user
    )
    result = update_direction_use_case()
    return result
