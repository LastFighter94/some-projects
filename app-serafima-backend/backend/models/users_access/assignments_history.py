from datetime import datetime
from enum import StrEnum

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class ActionType(StrEnum):
    CHANGE_USER_DATA = "user"
    CHANGE_POSITION = "position"
    CHANGE_PROJECT = "project"
    CHANGE_STAGE = "project_stage"
    CHANGE_ROLE = "role"


class UserAssignmentsHistoryModel(Base):
    """Модель истории назначений пользователей на проекты и должности"""

    __tablename__ = "user_assignments"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=func.now(),
    )
    action_type: Mapped[ActionType] = mapped_column(
        postgresql.ENUM(
            ActionType,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    comment: Mapped[str] = mapped_column(String, nullable=False)

    # relations
    user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE")
    )
    user: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[user_id]
    )
    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), nullable=True
    )
    created_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[created_by_id]
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"History(ID: {self.id}, Created_by: {self.created_by}, Comment: {self.comment})"
