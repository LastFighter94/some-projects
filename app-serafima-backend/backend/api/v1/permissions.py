from fastapi import APIRouter

from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.permissions.get_list import GetPermissionsListUseCase
from usecases.permissions.get_list import PermissionsList


router = APIRouter()


@router.get("/", response_model=PermissionsList)
def get_all_permissions(
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_permissions_list_use_case = GetPermissionsListUseCase(uow_manager)
    response_model = get_permissions_list_use_case()
    return response_model
