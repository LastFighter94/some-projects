from dataclasses import dataclass
from typing import List

from pydantic import BaseModel

from database.unit_of_work import SyncUnitOfWorkManager


class UserInvestmentProjectsWithRole(BaseModel):
    investment_projects_ids: list[int]


@dataclass
class GetUserInvestmentProjectsWithRolesUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int

    def __call__(self) -> List[UserInvestmentProjectsWithRole]:
        with self.uow_manager as uow:
            # Проверка существования пользователя
            uow.users.get_by_id(self.user_id)

            investment_projects_ids = (
                uow.users_roles.get_invest_project_ids_with_roles_by_user_id(
                    self.user_id
                )
            )

        pydantic_obj = UserInvestmentProjectsWithRole(
            investment_projects_ids=investment_projects_ids
        )
        return pydantic_obj
