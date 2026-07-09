from datetime import date
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean
from sqlalchemy import DATE
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

if TYPE_CHECKING:
    from models.camunda.camunda_docs import CamundaDocsModel

from database import Base
from models.calendar.calendar import CalendarModel


class CamundaQueryReportModel(Base):
    __tablename__ = "camunda_query_report"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    camunda_id: Mapped[str | None] = mapped_column(String(255))
    title: Mapped[str | None] = mapped_column(String(255))
    content: Mapped[str | None] = mapped_column(Text())
    file_creation_date: Mapped[datetime | None] = mapped_column(DateTime)
    responsibles: Mapped[str | None] = mapped_column(ARRAY(String(255)))
    owners: Mapped[str | None] = mapped_column(ARRAY(String(255)))
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    file_path: Mapped[str] = mapped_column(String(255))
    file_name: Mapped[str | None] = mapped_column(String(255))
    file_url: Mapped[str | None] = mapped_column(String(255))
    actual_uploaded_file_names_list: Mapped[str | None] = mapped_column(
        ARRAY(String(255))
    )
    completion_date: Mapped[date | None] = mapped_column(DATE)
    is_uploaded: Mapped[bool] = mapped_column(Boolean, default=False)
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)
    document_id: Mapped[int | None]

    calendar_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.calendar.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    calendar: Mapped["CalendarModel"] = relationship(back_populates="camunda_reports")

    plan_document_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.df_document.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    plan_document: Mapped["DFDocumentModel"] = relationship(  # noqa
        back_populates="camunda_reports"
    )

    camunda_docs: Mapped[list["CamundaDocsModel"]] = relationship(
        "CamundaDocsModel", back_populates="camunda_report"
    )

    __table_args__ = {"schema": "serafima"}
