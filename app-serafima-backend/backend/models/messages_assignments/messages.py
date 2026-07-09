from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.messages_assignments.assignments import AssignmentModel
    from models.operations import OperationModel
    from models.messages_assignments.readed_messages import ReadedMessagesModel
    from models.news.oper_news import OperNewsModel
    from models.news.milestone_news import MilestoneNewsModel


class MessageModel(Base):
    """
    Модель для реализации сообщений между пользователями
    """

    __tablename__ = "messages"

    id = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True,
    )
    operation_id: Mapped[int | None]
    created_by: Mapped[str] = mapped_column(String(255))
    recipient: Mapped[list[str]] = mapped_column(ARRAY(String(255)))
    title: Mapped[str | None] = mapped_column(String(255))
    message: Mapped[str]
    is_read: Mapped[bool] = mapped_column(Boolean, default=False)
    is_archived: Mapped[bool] = mapped_column(Boolean, default=False)
    is_deleted: Mapped[bool | None] = mapped_column(Boolean, default=False)
    archived_at: Mapped[datetime | None] = mapped_column(DateTime, default=None)

    file_path: Mapped[str | None] = mapped_column(String(255))
    file_name: Mapped[str | None] = mapped_column(String(255))
    is_urgent: Mapped[bool | None] = mapped_column(Boolean, default=False)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )

    operation_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.operations.id", name="fk_messages_operations")
    )
    parent_message_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.messages.id", name="fk_messages_responses_to_message_id")
    )

    assignments: Mapped[list["AssignmentModel"]] = relationship(
        "AssignmentModel",
        back_populates="message",
    )

    operation: Mapped["OperationModel"] = relationship(
        "OperationModel",
        back_populates="messages",
    )

    readed_messages: Mapped[list["ReadedMessagesModel"]] = relationship(
        "ReadedMessagesModel", back_populates="message"
    )

    oper_news: Mapped[list["OperNewsModel"]] = relationship(
        "OperNewsModel", back_populates="message"
    )

    milestone_news: Mapped[list["MilestoneNewsModel"]] = relationship(
        "MilestoneNewsModel", back_populates="message"
    )

    parent_message: Mapped["MessageModel"] = relationship(
        "MessageModel",
        foreign_keys=[parent_message_id],
        remote_side=[id],
        backref="child_messages",
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return (
            f"<id={self.id}, created_by={self.created_by}, recipient={self.recipient}, title={self.title}"
            f"is_read={self.is_read}, is_archived={self.is_archived}>"
        )
