from fastapi import APIRouter

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.menu import SerafimaMenuListResponse
from usecases.menu import GetSerafimaMenuUseCase


router = APIRouter()


@router.get("/menu/hierachy_objects", response_model=SerafimaMenuListResponse)
def get_serafima_menu(uow_manager: SyncUnitOfWorkManagerDep):
    use_case = GetSerafimaMenuUseCase(
        uow_manager=uow_manager,
    )
    response_model = use_case()
    return response_model
