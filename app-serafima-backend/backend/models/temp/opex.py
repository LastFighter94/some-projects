from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel


class OpexModel(Base):
    __tablename__ = "opex"
    __bind_key__ = "temp"

    # fields
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    category: Mapped[str | None] = mapped_column(String(1000))
    month: Mapped[str | None] = mapped_column(String(255))
    value: Mapped[float | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )
    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE")
    )

    # relations
    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        back_populates="opexes"
    )

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "temp.monitoring_catalog.id",
            name="opex_monitoring_id_fkey",
        )
    )
    monitoring: Mapped["MonitoringCatalogModel"] = relationship(  # noqa
        "MonitoringCatalogModel",
        lazy="selectin",
    )

    __table_args__ = (
        UniqueConstraint(
            "investment_project_id",
            "monitoring_id",
            "category",
            "month",
            name="uq_opex_unique_entry",
        ),
        {"schema": "temp"},
    )


class AdditionalOpexModel(Base):
    __tablename__ = "opex_additional"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    investment_project_id: Mapped[int]
    category: Mapped[str | None] = mapped_column(String(1000))
    value_base: Mapped[float | None]
    value_0: Mapped[float | None]
    value_1: Mapped[float | None]
    value_back: Mapped[float | None]
    value_sum: Mapped[float | None]
    comment: Mapped[str | None] = mapped_column(String(1000))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())

    __table_args__ = ({"schema": "temp"},)
