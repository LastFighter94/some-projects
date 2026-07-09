from datetime import date
from datetime import datetime
from enum import StrEnum

from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class UserReplacementStatus(StrEnum):
    # Срок замещения уже завершен
    COMPLETED = "completed"
    # Замещение в процессе
    RUN = "run"
    # Срок замещения еще не наступил
    NOT_STARTED = "not_started"


class UserReplacementModel(Base):
    """Модель назначения замещающего сотрудника для выбранного пользователя"""

    __tablename__ = "users_replace"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=func.now(),
    )
    # Дата начала замещения
    start_date: Mapped[date] = mapped_column(
        Date,
        default=func.now(),
    )
    # Дата окончания замещения
    end_date: Mapped[date] = mapped_column(
        Date,
        default=func.now(),
    )

    # Сотрудник-заместитель
    replaces_user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE")
    )
    # Сотрудник-заместитель
    replaces_user: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[replaces_user_id]
    )

    # Тот сотрудник, кого нужно заместить
    replaced_user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"),
    )
    replaced_user: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[replaced_user_id]
    )

    status: Mapped[str | None]

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"UserReplacement(ID: {self.id}, {self.replaces_user=}, {self.replaced_user=}, {self.start_date=}, {self.end_date=})"
