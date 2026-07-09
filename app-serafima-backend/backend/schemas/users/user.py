import uuid

from pydantic import Field

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProject
from schemas.users.assignment_history import AssignmentHistoryResponse
from schemas.users.position import PositionResponse
from schemas.users.role import RoleResponse
from schemas.users.role import RoleWithInvestmentProjectResponse


class UserBaseData(ConfBaseModel):
    login: str = Field(max_length=255, default=None)
    work_email: str = Field(max_length=255, default=None)
    email: str = Field(max_length=255, default=None)
    first_name: str = Field(max_length=50, default=None)
    last_name: str = Field(max_length=50, default=None)
    patronymic: str = Field(max_length=50, default=None)
    sub: uuid.UUID | None = Field(default=None)


class AuthUser(UserBaseData):
    pass


class AuthUserWithId(UserBaseData):
    id: int | None = None


class UserUpdate(UserBaseData):
    pass


class UserCreate(UserBaseData):
    pass


class UserResponse(UserBaseData):
    id: int


class UserShortResponse(ConfBaseModel):
    id: int | None
    full_name: str = Field(max_length=50, default=None)


class UserResponseWithRolesById(UserResponse):
    roles: list[RoleResponse]


class UserResponseWithPositionsById(UserResponse):
    positions: list[PositionResponse]


class UserResponseWithHistoryById(UserResponse):
    assignment_history: list[AssignmentHistoryResponse]


class UserResponseWithProjectsById(UserResponse):
    investment_projects: list[InvestmentProject]


class UserResponseById(UserResponse):
    roles: list[RoleResponse]
    users_roles: list[RoleWithInvestmentProjectResponse]
    positions: list[PositionResponse]
    investment_projects: list[InvestmentProject]


class UserListResponse(ConfBaseModel):
    users: list[UserResponseById]


class UserCreateForTest(UserBaseData):
    sub: str
