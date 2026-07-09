from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.projects.investment_project import UsersInvestmentProjectsData
from schemas.users.user import UserResponseWithProjectsById


@dataclass
class AddInvestmentProjectToUserUseCase:
    to_add: UsersInvestmentProjectsData
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UserResponseWithProjectsById:
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.to_add.user_id)
            for project_id in self.to_add.projects_id:
                project = uow.invest_projects.get_by_id(project_id)
                if project is None:
                    raise InvestProjectNotFound(
                        "Инвестиционный проект не найден в базе данных"
                    )
                uow.users_projects.create(user.id, project.id)
                uow.users_history.add_project(user, project)

            user = uow.users.get_by_id(self.to_add.user_id, need_projects=True)

            user_response = UserResponseWithProjectsById.model_validate(
                user, from_attributes=True
            )
            return user_response
