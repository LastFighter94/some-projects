from datetime import datetime

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class GasProductionModel(Base):
    __tablename__ = "fa_gas_production"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    investment_project_id: Mapped[int | None]
    category: Mapped[str | None] = mapped_column(String(255))
    value: Mapped[float | None]
    comment: Mapped[str | None]
    monitoring_version: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "temp.monitoring_catalog.id",
            name="fa_gas_production_fkey",
        )
    )

    monitoring: Mapped["MonitoringCatalogModel"] = relationship(  # noqa
        "MonitoringCatalogModel",
    )

    __table_args__ = (
        UniqueConstraint(
            "investment_project_id",
            "monitoring_id",
            "category",
            name="gas_production__constraint",
        ),
        {"schema": "temp"},
    )
