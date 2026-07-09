from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.role import RoleCopy


@dataclass
class CopyRoleUseCase:
    uow_manager: SyncUnitOfWorkManager
    ref_role: int
    name: str
    description: str | None

    def __call__(self) -> None:
        with self.uow_manager as uow:
            ref_role_obj = uow.roles.get_by_id(self.ref_role)
            to_create_role = RoleCopy(
                name=self.name,
                description=self.description,
                permissions=[i.id for i in ref_role_obj.permissions],
            )
            uow.roles.copy_role(to_create_role)
            uow.role_history.create_history_action(
                self.ref_role,
                action=f"Была скопирована роль {ref_role_obj.name}/{self.ref_role}",
            )
