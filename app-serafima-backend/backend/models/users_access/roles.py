from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.users_access.users import UserModel
    from models.users_access.permissions import RolePermissionModel
    from models.projects.investment_projects import InvestmentProjectModel
    from models.users_access.permissions import PermissionModel
    from models.users_access.role_history import RoleHistoryModel


class RoleModel(Base):
    """Роли пользователей"""

    __tablename__ = "roles"

    # fields
    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(50), unique=True)
    description: Mapped[str | None] = mapped_column(nullable=True)
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )
    # Когда True, роль добавляется автоматом для новых пользователей
    # Такая роль только одна может быть
    is_default: Mapped[bool] = mapped_column(Boolean, default=False, nullable=True)

    # relations
    users: Mapped[list["UserModel"]] = relationship(  # noqa
        back_populates="roles",
        secondary="serafima.users_roles",
        overlaps="users_roles",
    )
    users_roles: Mapped[list["UsersRolesModel"]] = relationship(
        "UsersRolesModel",
        back_populates="role",
        overlaps="users",
    )
    permissions: Mapped[list[PermissionModel]] = relationship(
        "PermissionModel",
        secondary="serafima.roles_permissions",
        back_populates="roles",
        overlaps="roles_permissions",
    )
    roles_permissions: Mapped[list[RolePermissionModel]] = relationship(
        "RolePermissionModel",
        back_populates="role",
        overlaps="permissions",
    )
    role_history: Mapped[list[RoleHistoryModel]] = relationship(
        "RoleHistoryModel",
        back_populates="role",
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"Role(ID: {self.id}, Name: {self.name})"


class UsersRolesModel(Base):
    """Таблица многие-ко-многим для User <--> Role"""

    __tablename__ = "users_roles"

    # fields
    user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), primary_key=True
    )
    role_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.roles.id", ondelete="CASCADE"), primary_key=True
    )
    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        primary_key=True,
    )

    # true – роль присвоена на период замещения
    # false – постоянная роль сотрудника
    is_replaced: Mapped[bool] = mapped_column(default=False, nullable=True)

    # relations
    user: Mapped[UserModel] = relationship(
        "UserModel",
        back_populates="users_roles",
        overlaps="users,roles",
    )
    role: Mapped[RoleModel] = relationship(
        "RoleModel",
        back_populates="users_roles",
        overlaps="users,roles",
    )
    investment_project: Mapped[InvestmentProjectModel] = relationship(
        "InvestmentProjectModel", back_populates="users_roles"
    )

    __table_args__ = {"schema": "serafima"}
