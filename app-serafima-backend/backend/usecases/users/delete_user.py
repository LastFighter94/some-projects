from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteUserUseCase:
    user_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            uow.users.delete(self.user_id)


@dataclass
class DeleteUserReplacementUseCase:
    replacement_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            to_delete = uow.users_replacement.get_by_id(
                self.replacement_id, need_exc=True
            )
            replaces_user_id = to_delete.replaces_user_id
            replaced_user = uow.users.get_by_id(to_delete.replaced_user_id)
            uow.users_roles.remove_roles_from_user_replace(replaces_user_id)
            uow.users_history.end_user_replacement(
                to_delete.replaces_user,
                to_delete.replaced_user,
                to_delete.start_date,
                to_delete.end_date,
            )
            uow.users_history.remove_user_replacement(replaced_user)
            uow.users_replacement.delete(self.replacement_id)
