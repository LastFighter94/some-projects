from collections import defaultdict
from dataclasses import dataclass
from datetime import datetime

from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import Session

from models.users_access.permissions import PermissionModel


class RolePermissionDTO(BaseModel):
    id: int
    name: str
    is_active: bool
    created_at: datetime


class ActivePermissionDTO(BaseModel):
    id: int
    codename: str
    name: str


class SetPermissionForRoleDTO(BaseModel):
    permission_id: int
    is_active: bool


@dataclass
class PermissionsRepository:
    session: Session

    def get_all(self) -> list[PermissionModel]:
        stmt = select(PermissionModel)

        result = self.session.scalars(stmt).all()
        return result

    def get_by_roles(self, role_ids: list[int]) -> dict[int, list[RolePermissionDTO]]:
        stmt = text(
            """
            SELECT
                rp.role_id,
                p.id AS permission_id,
                p.name AS permission_name,
                p.created_at AS permission_created_at,
                rp.is_active AS is_active
            FROM
                serafima.roles_permissions rp
            JOIN
                serafima.permissions p ON rp.permission_id = p.id
            WHERE
                rp.role_id IN :role_ids
            """
        )

        rows = self.session.execute(stmt, {"role_ids": tuple(role_ids)}).fetchall()

        role_permissions = defaultdict(list)

        for row in rows:
            role_permissions[row.role_id].append(
                RolePermissionDTO(
                    id=row.permission_id,
                    name=row.permission_name,
                    is_active=row.is_active,
                    created_at=row.permission_created_at,
                )
            )

        return dict(role_permissions)

    def get_active_by_role_id(self, role_id: int) -> list[ActivePermissionDTO]:
        stmt = text(
            """
            SELECT
                p.id AS permission_id,
                p.name AS permission_name,
                p.codename AS permission_codename
            FROM
                serafima.roles_permissions rp
            JOIN
                serafima.permissions p ON rp.permission_id = p.id
            WHERE
                rp.role_id = :role_id
                AND rp.is_active = true
            """
        )

        rows = self.session.execute(stmt, {"role_id": role_id}).all()

        active_permissions = []

        for row in rows:
            active_permissions.append(
                ActivePermissionDTO(
                    id=row.permission_id,
                    codename=row.permission_codename,
                    name=row.permission_name,
                )
            )

        return active_permissions

    def sync_role_permissions(
        self, role_id: int, permissions: list[SetPermissionForRoleDTO]
    ) -> None:
        """
        Синхронизация, для данной роли, записей таблицы serafima.roles_permissions,
        которая связывает роли и разрешения.

        Args:
            role_id (int): идентификатор роли
            permissions (list): разрешения которые должны быть связаны с этой ролью,
                связи с разрешениями, которые отсутствуют в permissions будут удалены.
        """

        if len(permissions) == 0:
            delete_stmt = text(
                """
                DELETE FROM serafima.roles_permissions
                WHERE role_id = :role_id
                """
            )
            self.session.execute(delete_stmt, {"role_id": role_id})
            return None

        insert_stmt = text(
            """
            INSERT INTO serafima.roles_permissions (role_id, permission_id, is_active)
            VALUES (:role_id, :permission_id, :is_active)
            ON CONFLICT (role_id, permission_id)
            DO UPDATE SET is_active = EXCLUDED.is_active
            """
        )
        insert_data = [
            {
                "role_id": role_id,
                "permission_id": perm.permission_id,
                "is_active": perm.is_active,
            }
            for perm in permissions
        ]
        self.session.execute(insert_stmt, insert_data)

        permission_ids = [perm.permission_id for perm in permissions]

        delete_stmt = text(
            """
            DELETE FROM serafima.roles_permissions
            WHERE role_id = :role_id AND permission_id NOT IN :permission_ids
            """
        )
        self.session.execute(
            delete_stmt, {"role_id": role_id, "permission_ids": tuple(permission_ids)}
        )

    def check_permissions_exist(self, permission_ids: list[int]) -> bool:
        if not permission_ids:
            return True

        permissions_stmt = text(
            "SELECT id FROM serafima.permissions WHERE id IN :permission_ids"
        )
        existing_permissions = self.session.execute(
            permissions_stmt, {"permission_ids": tuple(permission_ids)}
        ).all()

        existing_permission_ids = {row[0] for row in existing_permissions}

        if len(existing_permission_ids) != len(permission_ids):
            return False

        return True
