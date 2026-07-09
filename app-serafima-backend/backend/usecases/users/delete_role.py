from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound


@dataclass
class DeleteRoleFromUserUseCase:
    user_id: int
    role_id: int
    investment_project_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.user_id)
            role = uow.roles.get_by_id(self.role_id)
            inv_project = uow.invest_projects.get_by_id(self.investment_project_id)
            if not inv_project:
                raise InvestProjectNotFound(
                    "Инвестиционный проект не найден в базе данных"
                )
            uow.users_roles.delete(
                self.user_id, self.role_id, self.investment_project_id
            )
            uow.users_history.delete_role(user, role)
