from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.projects.investment_project import UsersInvestmentProjectsData


@dataclass
class DeleteInvestmentProjectFromUserUseCase:
    to_delete: UsersInvestmentProjectsData
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.to_delete.user_id)
            for project_id in self.to_delete.projects_id:
                project = uow.invest_projects.get_by_id(project_id)
                if project is None:
                    raise InvestProjectNotFound(
                        f"Инвестиционный проект {project} не найден в базе данных"
                    )
                uow.users_projects.delete(user.id, project.id)
                uow.users_history.delete_project(user, project)
