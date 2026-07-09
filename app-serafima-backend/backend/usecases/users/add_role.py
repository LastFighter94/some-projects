from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.role import UsersRolesData
from schemas.users.user import UserResponseWithRolesById


@dataclass
class AddRoleToUserUseCase:
    to_assign: UsersRolesData
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UserResponseWithRolesById:
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.to_assign.user_id)
            role = uow.roles.get_by_id(self.to_assign.role_id)
            investment_project = uow.invest_projects.get_by_id(
                self.to_assign.investment_project_id
            )
            # Проверям, что у пользователя есть впринципе связь с указанным ИП
            uow.users_projects.get_by_id(user.id, investment_project.id)

            # Если есть связь с ИП, то создаем связь роли и проекта
            uow.users_roles.create(user.id, role.id, investment_project.id)

            user = uow.users.get_by_id(self.to_assign.user_id, need_roles=True)
            uow.users_history.add_role(user, role)
            user_response = UserResponseWithRolesById.model_validate(
                user, from_attributes=True
            )
            return user_response
