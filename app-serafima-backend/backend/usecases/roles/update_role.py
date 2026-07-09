from dataclasses import dataclass

from pydantic import Field

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel


class RoleUpdateRequest(ConfBaseModel):
    name: str | None = Field(max_length=50, default=None)
    description: str | None = None
    is_default: bool | None = None


class RoleUpdateResponse(ConfBaseModel):
    id: int
    name: str
    description: str | None
    is_default: bool | None = None


@dataclass
class UpdateRoleUseCase:
    role_id: int
    to_update: RoleUpdateRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> RoleUpdateResponse:
        with self.uow_manager as uow:
            if self.to_update.is_default:
                default = uow.roles.get_default_role()
                if default and default.id != self.role_id:
                    uow.users_roles.remove_role_links(default.id)
                    uow.roles.stop_default_role()
            obj = uow.roles.update(self.role_id, self.to_update)
            uow.role_history.create_history_action(
                obj.id, action=f"Роль {obj.id}, {obj.name} была изменена"
            )
            role_response = RoleUpdateResponse.model_validate(obj, from_attributes=True)
            return role_response
