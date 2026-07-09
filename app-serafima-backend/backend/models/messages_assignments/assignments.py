from datetime import date
from datetime import datetime
from enum import auto
from enum import StrEnum
from typing import TYPE_CHECKING

from sqlalchemy import ARRAY
from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import Enum as SaEnum
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.messages_assignments.messages import MessageModel
    from models.news.oper_news import OperNewsModel
    from models.operations import OperationModel


class AssignmentStatus(StrEnum):
    ASSIGNED = auto()
    IN_PROGRESS = auto()
    COMPLETED = auto()
    CANCELLED = auto()


class CamundaStatus(StrEnum):
    STARTED = auto()
    OPENED = auto()
    CLOSED = auto()


class AssignmentModel(Base):
    __tablename__ = "assignments"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(255))
    content: Mapped[str | None]
    control_date: Mapped[date | None] = mapped_column(Date)
    is_urgent: Mapped[bool]
    file_url: Mapped[str | None] = mapped_column(String(255))
    operation_id: Mapped[int | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    commentary: Mapped[str | None]
    deligated_to: Mapped[str | None]
    task_link: Mapped[str | None]
    business_key: Mapped[str | None] = mapped_column(String(255))
    responsibles: Mapped[str | None] = mapped_column(ARRAY(String()))
    owners: Mapped[str | None] = mapped_column(ARRAY(String()))

    status: Mapped[str] = mapped_column(
        SaEnum(CamundaStatus, native_enum=False, validate_strings=True),
        default=CamundaStatus.STARTED,
    )

    message_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.messages.id", name="fk_assignments_messages", ondelete="SET NULL"
        )
    )

    operation_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.operations.id",
            name="fk_assignments_operations",
            ondelete="SET NULL",
        )
    )

    message: Mapped["MessageModel"] = relationship(
        "MessageModel",
        back_populates="assignments",
    )

    operation: Mapped["OperationModel"] = relationship(
        "OperationModel",
        back_populates="assignments",
    )

    oper_news: Mapped[list["OperNewsModel"]] = relationship(
        "OperNewsModel", back_populates="assignment"
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return (
            f"<id={self.id},status={self.status}, assigned_to_email={self.responsibles},"
            f" created_by_email={self.owners},"
            f" control_date={self.control_date}, is_urgent={self.is_urgent},"
        )
