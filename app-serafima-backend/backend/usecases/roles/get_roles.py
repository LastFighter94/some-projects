from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel


class Permission(ConfBaseModel):
    id: int
    name: str
    is_active: bool
    created_at: datetime


class RoleDetailResponse(ConfBaseModel):
    id: int
    name: str
    description: str | None
    created_at: datetime
    updated_at: datetime
    is_default: bool | None
    permissions: list[Permission]


class RolesListResponse(ConfBaseModel):
    roles: list[RoleDetailResponse]


@dataclass
class GetRoleListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> RolesListResponse:
        with self.uow_manager as uow:
            role_model_objs = uow.roles.get_all()

            if not role_model_objs:
                return RolesListResponse(roles=[])

            roles_permissions_map = uow.permissions.get_by_roles(
                role_ids=[x.id for x in role_model_objs]
            )

            role_pydantic_objs = []

            for obj in role_model_objs:
                permissions = roles_permissions_map.get(obj.id, [])

                role_pydantic_objs.append(
                    RoleDetailResponse(
                        id=obj.id,
                        name=obj.name,
                        description=obj.description,
                        created_at=obj.created_at,
                        updated_at=obj.updated_at,
                        permissions=permissions,
                        is_default=obj.is_default,
                    )
                )

        return RolesListResponse(roles=role_pydantic_objs)


@dataclass
class GetRoleByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    role_id: int

    def __call__(self) -> RoleDetailResponse:
        with self.uow_manager as uow:
            obj = uow.roles.get_by_id(self.role_id)

            roles_permissions_map = uow.permissions.get_by_roles(role_ids=[obj.id])
            permissions = roles_permissions_map.get(obj.id, [])

            role_response = RoleDetailResponse(
                id=obj.id,
                name=obj.name,
                description=obj.description,
                created_at=obj.created_at,
                updated_at=obj.updated_at,
                permissions=permissions,
                is_default=obj.is_default,
            )

        return role_response
