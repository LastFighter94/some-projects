from datetime import date
from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.df.df_catalog import DFCatalogModel
    from models.camunda.camunda import CamundaQueryReportModel


class CalendarModel(Base):
    __tablename__ = "calendar"
    __bind_key__ = "serafima"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    description: Mapped[str] = mapped_column(String, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    current_date: Mapped[date] = mapped_column(Date, unique=True, default=func.now())

    # relationships
    df_catalogs: Mapped[List["DFCatalogModel"]] = relationship(
        back_populates="calendar",
        lazy="selectin",
    )

    camunda_reports: Mapped[List["CamundaQueryReportModel"]] = relationship(
        back_populates="calendar",
        lazy="selectin",
    )

    df_plan_catalogs: Mapped[List["DFPlanInfoModel"]] = relationship(  # noqa
        back_populates="calendar",
        lazy="selectin",
    )

    plan_reports: Mapped[List["DFDocumentModel"]] = relationship(  # noqa
        back_populates="calendar",
        lazy="selectin",
    )

    __table_args__ = ({"schema": "serafima"},)

    def __repr__(self):
        return f"CalendarModel(ID: {self.id}, date: {self.current_date}, description: {self.description})"
