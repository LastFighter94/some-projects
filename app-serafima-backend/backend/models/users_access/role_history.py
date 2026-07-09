from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.users_access.roles import RoleModel


class RoleHistoryModel(Base):
    """История изменений роли пользователя"""

    __tablename__ = "role_history"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    action: Mapped[str | None] = mapped_column(String(255), nullable=True)
    creation_date: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    role_id: Mapped[int] = mapped_column(
        ForeignKey(
            "serafima.roles.id", name="fk_role_history_role_id", ondelete="CASCADE"
        )
    )

    role: Mapped[RoleModel] = relationship("RoleModel", back_populates="role_history")

    __table_args__ = {"schema": "serafima"}
