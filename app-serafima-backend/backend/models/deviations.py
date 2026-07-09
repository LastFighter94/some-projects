from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.users_access import UserModel


class DeviationModel(Base):
    __tablename__ = "deviations"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    reason: Mapped[str | None]
    root_reason: Mapped[str | None]
    reason_category_id: Mapped[str | None]
    is_high_priority: Mapped[bool | None]
    is_notified: Mapped[bool | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )
    author: Mapped[str | None] = mapped_column(
        ForeignKey(
            "serafima.users.work_email",
            name="fk_deviations_author_users_work_email",
            onupdate="CASCADE",
        )
    )

    operation_id: Mapped[int]
    operation_topic: Mapped[str] = mapped_column(String(255))

    user: Mapped["UserModel"] = relationship("UserModel", back_populates="deviations")

    __table_args__ = {"schema": "serafima"}
