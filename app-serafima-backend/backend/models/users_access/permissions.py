from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.users_access.roles import RoleModel


class PermissionModel(Base):
    __tablename__ = "permissions"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255))
    codename: Mapped[str] = mapped_column(String(100), unique=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())

    # relations
    roles_permissions: Mapped[list["RolePermissionModel"]] = relationship(
        "RolePermissionModel",
        back_populates="permission",
        overlaps="roles",
    )
    roles: Mapped[list["RoleModel"]] = relationship(
        "RoleModel",
        secondary="serafima.roles_permissions",
        back_populates="permissions",
        overlaps="roles_permissions",
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"Permission(ID: {self.id}, Name: {self.name})"


class RolePermissionModel(Base):
    __tablename__ = "roles_permissions"

    # fields
    role_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.roles.id", ondelete="CASCADE"), primary_key=True
    )
    permission_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.permissions.id", ondelete="CASCADE"), primary_key=True
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    # relations
    role: Mapped["RoleModel"] = relationship(
        "RoleModel",
        back_populates="roles_permissions",
        overlaps="permissions,roles",
    )
    permission: Mapped[PermissionModel] = relationship(
        "PermissionModel",
        back_populates="roles_permissions",
        overlaps="permissions,roles",
    )

    __table_args__ = {"schema": "serafima"}
