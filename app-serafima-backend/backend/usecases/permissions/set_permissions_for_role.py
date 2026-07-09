from dataclasses import dataclass

from sqlalchemy.exc import SQLAlchemyError

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import PermissionNotFound
from exceptions.api import SetPermissionForRoleError
from repositories.permissions import SetPermissionForRoleDTO
from schemas import ConfBaseModel


class Permission(ConfBaseModel):
    id: int
    is_active: bool


class SetPermissionsRequest(ConfBaseModel):
    permissions: list[Permission]


@dataclass
class SetPermissionsForRoleUseCase:
    role_id: int
    permissions: SetPermissionsRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> None:
        permissions_for_role = [
            SetPermissionForRoleDTO(permission_id=perm.id, is_active=perm.is_active)
            for perm in self.permissions.permissions
        ]

        with self.uow_manager as uow:
            uow.roles.get_by_id(self.role_id)

            is_permissions_exists = uow.permissions.check_permissions_exist(
                permission_ids=[perm.id for perm in self.permissions.permissions]
            )

            if not is_permissions_exists:
                raise PermissionNotFound

            try:
                uow.permissions.sync_role_permissions(
                    self.role_id, permissions_for_role
                )
                role_name = uow.roles.get_by_id(self.role_id).name
                uow.role_history.create_history_action(
                    self.role_id,
                    action=f"У роли {self.role_id}, {role_name} были изменены полномочия",
                )
            except SQLAlchemyError:
                raise SetPermissionForRoleError
