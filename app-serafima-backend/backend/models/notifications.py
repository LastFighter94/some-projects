import uuid
from datetime import datetime

from sqlalchemy import DateTime
from sqlalchemy import Enum as SaEnum
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Index
from sqlalchemy import Integer
from sqlalchemy import JSON
from sqlalchemy import String
from sqlalchemy import Uuid
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base
from enums.notification_status import NotificationStatus


class NotificationModel(Base):
    __tablename__ = "notifications"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True)
    content: Mapped[dict] = mapped_column(JSON)
    status: Mapped[str] = mapped_column(
        SaEnum(NotificationStatus, native_enum=False, validate_strings=True),
        default=NotificationStatus.CREATED,
    )
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    processed_at: Mapped[datetime] = mapped_column(DateTime, nullable=True)
    error_message: Mapped[str] = mapped_column(String, nullable=True)
    error_code: Mapped[int] = mapped_column(Integer, nullable=True)

    assignment_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("serafima.assignments.id"), nullable=True
    )
    message_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("serafima.messages.id"), nullable=True
    )
    deviation_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("serafima.deviations.id"),
        nullable=True,
    )

    __table_args__ = (
        Index("notifications_status_index", "status"),
        {"schema": "serafima"},
    )
