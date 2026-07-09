from pydantic import Field

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProjectShortResponse


class RoleBaseData(ConfBaseModel):
    name: str = Field(max_length=50, default=None)
    is_default: bool | None = False


class RoleCreate(RoleBaseData):
    pass


class RoleCopy(RoleBaseData):
    description: str | None
    permissions: list


class RoleUpdate(RoleBaseData):
    pass


class RoleResponse(RoleBaseData):
    id: int


class RoleWithInvestmentProjectResponse(ConfBaseModel):
    role: RoleResponse
    investment_project: InvestmentProjectShortResponse


class RoleListResponse(ConfBaseModel):
    roles: list[RoleResponse]


class UsersRolesData(ConfBaseModel):
    user_id: int
    role_id: int
    investment_project_id: int
