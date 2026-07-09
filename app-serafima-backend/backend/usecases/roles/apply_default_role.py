from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from services.auth_tokens import update_user_default_role_logic


@dataclass
class ApplyDefaultRoleUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            default_role = uow.roles.get_default_role()
            if not default_role:
                return
            for user in uow.users.get_all():
                update_user_default_role_logic(uow, user, default_role)
