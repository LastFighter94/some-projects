from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas import ConfBaseModel


class Permission(ConfBaseModel):
    id: int
    codename: str
    name: str


class PermissionsResponse(ConfBaseModel):
    items: list[Permission]


@dataclass
class GetUserPermissionsForInvestmentProjectUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int
    investment_project_id: int

    def __call__(self) -> PermissionsResponse:
        with self.uow_manager as uow:
            # Проверка существования пользователя
            uow.users.get_by_id(self.user_id)

            investment_project_id = uow.invest_projects.get_by_id(
                self.investment_project_id
            )

            if investment_project_id is None:
                raise InvestProjectNotFound

            role_ids = uow.users_roles.get_role_id_for_investment_project(
                user_id=self.user_id, investment_project_id=self.investment_project_id
            )

            if not role_ids:
                return PermissionsResponse(items=[])
            permissions_by_role_dtos = []
            for role_id in role_ids:
                permissions_by_role_dtos += uow.permissions.get_active_by_role_id(
                    role_id
                )

        permissions_pydantic_objs = [
            Permission.model_validate(perm) for perm in permissions_by_role_dtos
        ]

        return PermissionsResponse(items=permissions_pydantic_objs)
