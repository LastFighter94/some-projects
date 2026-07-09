import uuid
from typing import Optional

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import Response
from fastapi import status
from fastapi.security import HTTPAuthorizationCredentials

from api.v1.depends import get_bearer_token
from api.v1.depends import SyncUnitOfWorkManagerDep
from clients.auth_service import AuthServiceClient
from exceptions.api import AuthorizationError
from models.users_access.assignments_history import ActionType
from schemas.projects.investment_project import UsersInvestmentProjectsData
from schemas.users.position import UsersPositionsData
from schemas.users.role import UsersRolesData
from schemas.users.user import AuthUserWithId
from schemas.users.user import UserListResponse
from schemas.users.user import UserResponseById
from schemas.users.user import UserResponseWithHistoryById
from schemas.users.user import UserResponseWithPositionsById
from schemas.users.user import UserResponseWithProjectsById
from schemas.users.user import UserResponseWithRolesById
from schemas.users.users_replace import UserReplacementCreate
from schemas.users.users_replace import UserReplacementListResponse
from schemas.users.users_replace import UserReplacementResponse
from services.auth_tokens import get_user_from_access_token
from usecases.users.add_invest_project import AddInvestmentProjectToUserUseCase
from usecases.users.add_role import AddRoleToUserUseCase
from usecases.users.change_position import ChangePositionForUserUseCase
from usecases.users.create_user import AddUserReplacementUseCase
from usecases.users.create_user import CreatedUser as CreateUserResponse
from usecases.users.create_user import CreateUserUseCase
from usecases.users.create_user import UserToCreate as CreateUserRequest
from usecases.users.delete_invest_project import DeleteInvestmentProjectFromUserUseCase
from usecases.users.delete_position import DeletePositionFromUserUseCase
from usecases.users.delete_role import DeleteRoleFromUserUseCase
from usecases.users.delete_user import DeleteUserReplacementUseCase
from usecases.users.delete_user import DeleteUserUseCase
from usecases.users.get_investment_projects_with_roles import (
    GetUserInvestmentProjectsWithRolesUseCase,
)
from usecases.users.get_investment_projects_with_roles import (
    UserInvestmentProjectsWithRole,
)
from usecases.users.get_user_permissions_for_investment_project import (
    GetUserPermissionsForInvestmentProjectUseCase,
)
from usecases.users.get_user_permissions_for_investment_project import (
    PermissionsResponse,
)
from usecases.users.get_users import GetUserByIdOrSubUseCase
from usecases.users.get_users import GetUserHistoryByIdUseCase
from usecases.users.get_users import GetUserListUseCase
from usecases.users.get_users import GetUserReplacementListUseCase
from usecases.users.update_user import UpdatedUser as UpdateUserResponse
from usecases.users.update_user import UpdateUserUseCase
from usecases.users.update_user import UserToUpdate as UpdateUserRequest


router = APIRouter()


@router.get("/", response_model=UserListResponse)
def get_all_users(uow_manager: SyncUnitOfWorkManagerDep):
    get_user_list_use_case = GetUserListUseCase(uow_manager=uow_manager)
    response_model = get_user_list_use_case()
    return response_model


@router.get(
    "/me",
    response_model=AuthUserWithId | None,
    description=(
        "Получить данные текущего пользователя в данном сеансе. Нужно передавать ключ Bearer"
    ),
)
def get_me(
    uow_manager: SyncUnitOfWorkManagerDep,
    auth: Optional[HTTPAuthorizationCredentials] = Depends(get_bearer_token),
    algorithm: str = "RS256",
) -> AuthUserWithId | None:
    if auth is None or auth.scheme != "Bearer":
        raise AuthorizationError("Должна использоваться схема аутентификации 'Bearer'")

    access_token = auth.credentials

    with AuthServiceClient() as client:
        public_key = client.get_auth_server_public_key()

    auth_user = get_user_from_access_token(
        access_token=access_token,
        public_key=public_key,
        algorithm=algorithm,
    )

    auth_user.work_email = auth_user.work_email.lower()

    with uow_manager as uow:
        user_from_db = uow.users.get_by_sub(auth_user.sub)

    if user_from_db:
        return AuthUserWithId.model_validate(user_from_db)
    return None


@router.get("/{user_id}", response_model=UserResponseById | None)
def get_user_by_id(uow_manager: SyncUnitOfWorkManagerDep, user_id: int):
    get_user_use_case = GetUserByIdOrSubUseCase(
        uow_manager=uow_manager,
        user_id=user_id,
    )
    response_model = get_user_use_case()
    return response_model


@router.get("/from_sub/{sub_id}", response_model=UserResponseById | None)
def get_user_by_sub(uow_manager: SyncUnitOfWorkManagerDep, sub_id: uuid.UUID):
    get_user_use_case = GetUserByIdOrSubUseCase(
        uow_manager=uow_manager,
        user_sub=sub_id,
    )
    response_model = get_user_use_case()
    return response_model


@router.post(
    "/", response_model=CreateUserResponse, status_code=status.HTTP_201_CREATED
)
def create_user(uow_manager: SyncUnitOfWorkManagerDep, body: CreateUserRequest):
    create_user_use_case = CreateUserUseCase(uow_manager=uow_manager, to_create=body)
    response_model = create_user_use_case()
    return response_model


@router.patch("/{user_id}/", response_model=UpdateUserResponse)
def update_user(
    user_id: int, body: UpdateUserRequest, uow_manager: SyncUnitOfWorkManagerDep
):
    update_user_use_case = UpdateUserUseCase(
        user_id=user_id,
        to_update=body,
        uow_manager=uow_manager,
    )
    response_model = update_user_use_case()
    return response_model


@router.delete("/{user_id}/", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    delete_user_use_case = DeleteUserUseCase(user_id=user_id, uow_manager=uow_manager)
    delete_user_use_case()


@router.post("/addRole", response_model=UserResponseWithRolesById)
def add_role_to_user(to_assign: UsersRolesData, uow_manager: SyncUnitOfWorkManagerDep):
    add_role_to_user_use_case = AddRoleToUserUseCase(
        to_assign=to_assign, uow_manager=uow_manager
    )
    response_model = add_role_to_user_use_case()
    return response_model


@router.delete(
    "/{user_id}/deleteRole/{role_id}/{investment_project_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_role_from_user(
    user_id: int,
    role_id: int,
    investment_project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    delete_user_role_use_case = DeleteRoleFromUserUseCase(
        user_id=user_id,
        role_id=role_id,
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
    )
    return delete_user_role_use_case()


@router.post("/changePosition", response_model=UserResponseWithPositionsById)
def change_position_for_user(
    to_change: UsersPositionsData,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    change_position_use_case = ChangePositionForUserUseCase(
        to_change=to_change,
        uow_manager=uow_manager,
    )
    response_model = change_position_use_case()
    return response_model


@router.delete(
    "/{user_id}/deletePosition/{position_id}", status_code=status.HTTP_204_NO_CONTENT
)
def delete_position_from_user(
    user_id: int, position_id: int, uow_manager: SyncUnitOfWorkManagerDep
):
    delete_user_position_use_case = DeletePositionFromUserUseCase(
        user_id=user_id, position_id=position_id, uow_manager=uow_manager
    )
    return delete_user_position_use_case()


@router.get("/{user_id}/history", response_model=UserResponseWithHistoryById)
def get_assignments_history_for_user(
    user_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
    action_type: ActionType = Query(default=None),
):
    get_history_for_user = GetUserHistoryByIdUseCase(
        uow_manager=uow_manager,
        user_id=user_id,
        action_type=action_type,
    )
    response_model = get_history_for_user()
    return response_model


@router.post("/addInvestmentPojects", response_model=UserResponseWithProjectsById)
def add_investment_projects_to_user(
    to_add: UsersInvestmentProjectsData,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    add_project_to_user = AddInvestmentProjectToUserUseCase(
        uow_manager=uow_manager,
        to_add=to_add,
    )
    response_model = add_project_to_user()
    return response_model


@router.post("/deleteInvestmentProjects", status_code=status.HTTP_204_NO_CONTENT)
def delete_investment_projects_from_user(
    to_delete: UsersInvestmentProjectsData,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    delete_inv_project_use_case = DeleteInvestmentProjectFromUserUseCase(
        to_delete=to_delete, uow_manager=uow_manager
    )
    delete_inv_project_use_case()


@router.get(
    "/{user_id}/roles/investmentProjects",
    response_model=UserInvestmentProjectsWithRole,
    description=(
        "Получить идентификаторы инвестиционных проектов в которых у пользователя есть роль."
    ),
)
def get_user_investment_projects_with_roles(
    user_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    use_case = GetUserInvestmentProjectsWithRolesUseCase(
        user_id=user_id,
        uow_manager=uow_manager,
    )
    response_model = use_case()
    return response_model


@router.get(
    "/{user_id}/investmentProjects/{investment_project_id}/permissions",
    response_model=PermissionsResponse,
    description=("Получить права пользователя в данном инвестиционном проекте."),
)
def get_user_permissions_for_project(
    user_id: int,
    investment_project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    use_case = GetUserPermissionsForInvestmentProjectUseCase(
        user_id=user_id,
        investment_project_id=investment_project_id,
        uow_manager=uow_manager,
    )
    response_model = use_case()
    return response_model


@router.get(
    "/employee_replace/get_replacement",
    response_model=UserReplacementListResponse,
    description=(
        "Получить информацию о замещающем пользователе и сроках для указанного сотрудника."
    ),
)
def get_users_replacement(
    uow_manager: SyncUnitOfWorkManagerDep,
    user_id: int | None = Query(default=None),
):
    use_case = GetUserReplacementListUseCase(
        user_id=user_id,
        uow_manager=uow_manager,
    )
    response_model = use_case()
    return response_model


@router.post(
    "/employee_replace",
    response_model=UserReplacementResponse,
    description=(
        "Добавить информацию о замещающем пользователе и сроках для указанного сотрудника."
    ),
)
def add_user_replacement(
    to_create: UserReplacementCreate,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    use_case = AddUserReplacementUseCase(
        to_create=to_create,
        uow_manager=uow_manager,
    )
    response_model = use_case()
    return response_model


@router.delete(
    "/employee_replace/{replacement_id}",
    description=(
        "Удалить информацию о замещающем пользователе и сроках для указанного сотрудника."
    ),
)
def delete_user_replacement(
    replacement_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    use_case = DeleteUserReplacementUseCase(
        replacement_id=replacement_id,
        uow_manager=uow_manager,
    )
    use_case()
    return Response(status_code=200)
