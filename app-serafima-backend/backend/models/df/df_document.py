from datetime import date
from typing import List

from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import JSON
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class DFDocumentModel(Base):
    """
    Модель для хранения документов(расписания) для поручений
    """

    __tablename__ = "df_document"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    updated: Mapped[date | None] = mapped_column(Date, default=None, nullable=True)
    current_date: Mapped[date] = mapped_column(Date, default=func.now())
    description: Mapped[str] = mapped_column(String, nullable=True)
    file_name: Mapped[str] = mapped_column(String, nullable=True)
    responsible_users: Mapped[dict] = mapped_column(JSON, nullable=True)
    document_id: Mapped[int] = mapped_column(BigInteger, nullable=True)
    document_status: Mapped[int] = mapped_column(Integer, nullable=True)
    modify_fields: Mapped[str | None] = mapped_column(String, nullable=True)

    camunda_reports: Mapped[List["CamundaQueryReportModel"]] = relationship(  # noqa
        back_populates="plan_document",
        lazy="selectin",
    )

    calendar_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.calendar.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    calendar: Mapped["CalendarModel"] = relationship(  # noqa
        back_populates="plan_reports"
    )

    __table_args__ = (
        UniqueConstraint(
            "current_date",
            "description",
            "file_name",
            name="df_document_uniq_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"DFDocument({self.id=}, {self.current_date=}, {self.description=})"
