from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteRoleUseCase:
    role_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            role_name = uow.roles.get_by_id(self.role_id).name
            uow.users_roles.remove_role_links(self.role_id)
            uow.roles.delete(self.role_id)
            uow.role_history.create_history_action(
                self.role_id, action=f"Роль {self.role_id}, {role_name} была удалена"
            )
