from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.camunda.camunda import CamundaQueryReportModel


class CamundaDocsModel(Base):
    __tablename__ = "camunda_docs"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    actual_uploaded_file_name: Mapped[str | None]
    mask_file_name: Mapped[str | None]
    download_file_name: Mapped[str | None]
    open_cloud_link: Mapped[str | None]
    document_id: Mapped[int | None]
    file_creation_date: Mapped[datetime | None]
    download_file_link: Mapped[str | None]
    responsibles: Mapped[list[int] | None] = mapped_column(ARRAY(Integer))
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), server_onupdate=func.now()
    )
    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", name="fk_camunda_docs_created_by_id")
    )
    updated_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", name="fk_camunda_docs_updated_by_id")
    )

    report_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.camunda_query_report.id", name="fk_camunda_docs_report_id")
    )

    camunda_report: Mapped["CamundaQueryReportModel"] = relationship(
        "CamundaQueryReportModel", back_populates="camunda_docs"
    )

    __table_args__ = {"schema": "serafima"}
