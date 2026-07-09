from typing import Sequence

from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import RoleDataError
from exceptions.api import RoleHasUsersError
from exceptions.api import RoleNotFound
from models import RolePermissionModel
from models.users_access import RoleModel
from schemas.users.role import RoleCopy
from schemas.users.role import RoleCreate
from schemas.users.role import RoleUpdate


class SyncRolesRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, to_create: RoleCreate) -> RoleModel:
        new_obj = RoleModel(
            name=to_create.name,
            description=to_create.description,
            is_default=to_create.is_default,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise RoleDataError(str(exc.orig))
        return new_obj

    def stop_default_role(self):
        """Обнуляем признак is_default у ролей"""
        stmt = (
            update(RoleModel)
            .where(
                or_(
                    RoleModel.is_default != False,  # noqa
                    RoleModel.is_default == None,  # noqa
                )
            )
            .values(is_default=False)
        )
        self.session.execute(statement=stmt)
        self.session.flush()

    def update(
        self,
        role_id: int,
        to_update: RoleUpdate,
    ) -> RoleModel:
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=RoleModel).where(RoleModel.id == role_id).values(update_data)
        )
        self.session.execute(statement=update_stmt)
        self.session.flush()
        return self.get_by_id(role_id)

    def get_all(self, is_deleted: bool = False) -> Sequence[RoleModel]:
        stmt = (
            select(RoleModel)
            .where(RoleModel.is_deleted == is_deleted)
            .order_by(RoleModel.id)
        )
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(
        self, role_id: int, need_users: bool = False, is_deleted: bool = False
    ) -> RoleModel:
        stmt = (
            select(RoleModel)
            .where(RoleModel.id == role_id, RoleModel.is_deleted == is_deleted)
            .order_by(RoleModel.id)
        )
        if need_users:
            stmt = stmt.options(selectinload(RoleModel.users))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise RoleNotFound
        return obj

    def get_default_role(self) -> RoleModel | None:
        stmt = select(RoleModel).where(
            RoleModel.is_default == True,  # noqa
            RoleModel.is_deleted == False,  # noqa
        )

        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def delete(self, role_id: int):
        role = self.get_by_id(role_id, need_users=True)
        if role.users:
            raise RoleHasUsersError

        role.is_deleted = True
        self.session.flush()

    def copy_role(self, to_create: RoleCopy):
        new_obj = RoleModel(
            name=to_create.name,
            description=to_create.description,
            is_default=to_create.is_default,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise RoleDataError(str(exc.orig))
        try:
            for perm in to_create.permissions:
                perm_obj = RolePermissionModel(
                    role_id=new_obj.id,
                    permission_id=perm,
                )
                self.session.add(perm_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise RoleDataError(str(exc.orig))
        return new_obj
