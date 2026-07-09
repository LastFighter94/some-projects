from dataclasses import dataclass

from pydantic import Field

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel
from schemas.users.role import RoleResponse


class RoleCreateRequest(ConfBaseModel):
    name: str = Field(max_length=50)
    description: str | None = None
    is_default: bool | None = None


class RoleCreateResponse(ConfBaseModel):
    id: int
    name: str
    description: str | None
    is_default: bool | None = None


@dataclass
class CreateRoleUseCase:
    to_create: RoleCreateRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> RoleResponse:
        with self.uow_manager as uow:
            if self.to_create.is_default:
                default = uow.roles.get_default_role()
                if default:
                    uow.users_roles.remove_role_links(default.id)
                    uow.roles.stop_default_role()
            obj = uow.roles.create(self.to_create)
            uow.role_history.create_history_action(
                obj.id, action=f"Создана роль {obj.id}, {obj.name}"
            )

            role_response = RoleCreateResponse.model_validate(obj)
            return role_response
