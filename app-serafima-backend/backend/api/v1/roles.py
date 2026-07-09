from fastapi import APIRouter
from fastapi import Response
from fastapi import status

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.users.role_history import RoleHistoryListResponse
from usecases.permissions.set_permissions_for_role import SetPermissionsForRoleUseCase
from usecases.permissions.set_permissions_for_role import SetPermissionsRequest
from usecases.roles.apply_default_role import ApplyDefaultRoleUseCase
from usecases.roles.copy_role import CopyRoleUseCase
from usecases.roles.create_role import CreateRoleUseCase
from usecases.roles.create_role import RoleCreateRequest
from usecases.roles.create_role import RoleCreateResponse
from usecases.roles.delete_role import DeleteRoleUseCase
from usecases.roles.get_role_history import GetRoleHistoryUseCase
from usecases.roles.get_roles import GetRoleByIdUseCase
from usecases.roles.get_roles import GetRoleListUseCase
from usecases.roles.get_roles import RoleDetailResponse
from usecases.roles.get_roles import RolesListResponse
from usecases.roles.update_role import RoleUpdateRequest
from usecases.roles.update_role import RoleUpdateResponse
from usecases.roles.update_role import UpdateRoleUseCase

router = APIRouter()


@router.get("/", response_model=RolesListResponse)
def get_all_roles(uow_manager: SyncUnitOfWorkManagerDep):
    get_roles_use_case = GetRoleListUseCase(uow_manager=uow_manager)
    response_model = get_roles_use_case()
    return response_model


@router.get("/{role_id}/", response_model=RoleDetailResponse | None)
def get_role_by_id(role_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_role_use_case = GetRoleByIdUseCase(uow_manager=uow_manager, role_id=role_id)
    response_model = get_role_use_case()
    return response_model


@router.post(
    "/", response_model=RoleCreateResponse, status_code=status.HTTP_201_CREATED
)
def create_role(to_create: RoleCreateRequest, uow_manager: SyncUnitOfWorkManagerDep):
    create_role_use_case = CreateRoleUseCase(
        to_create=to_create, uow_manager=uow_manager
    )
    response_model = create_role_use_case()
    return response_model


@router.put("/{role_id}/", response_model=RoleUpdateResponse)
def update_role(
    role_id: int, to_update: RoleUpdateRequest, uow_manager: SyncUnitOfWorkManagerDep
):
    update_role_use_case = UpdateRoleUseCase(
        role_id=role_id, to_update=to_update, uow_manager=uow_manager
    )
    response_model = update_role_use_case()
    return response_model


@router.delete("/{role_id}/", status_code=status.HTTP_204_NO_CONTENT)
def delete_role(role_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    delete_role_use_case = DeleteRoleUseCase(role_id=role_id, uow_manager=uow_manager)
    delete_role_use_case()


@router.post("/{role_id}/permissions/")
def set_permissions_for_role(
    role_id: int,
    permissions: SetPermissionsRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    set_permissions_use_case = SetPermissionsForRoleUseCase(
        role_id=role_id,
        permissions=permissions,
        uow_manager=uow_manager,
    )
    set_permissions_use_case()

    return Response(status_code=status.HTTP_200_OK)


@router.post("/apply_default")
def apply_default_role_to_users(
    uow_manager: SyncUnitOfWorkManagerDep,
):
    apply_default_role = ApplyDefaultRoleUseCase(uow_manager)
    apply_default_role()
    return Response(status_code=status.HTTP_200_OK)


@router.post("/copy_role")
def copy_role(
    uow_manager: SyncUnitOfWorkManagerDep,
    ref_role: int,
    name: str,
    description: str | None = None,
):
    copy_role_use_case = CopyRoleUseCase(
        uow_manager=uow_manager,
        ref_role=ref_role,
        name=name,
        description=description,
    )
    copy_role_use_case()
    return Response(status_code=status.HTTP_200_OK)


@router.get("/history/{role_id}", response_model=RoleHistoryListResponse)
def get_role_history(role_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    role_history_use_case = GetRoleHistoryUseCase(
        uow_manager=uow_manager,
        role_id=role_id,
    )
    response_model = role_history_use_case()
    return response_model
