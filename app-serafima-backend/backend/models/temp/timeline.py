from datetime import date

from sqlalchemy import BigInteger
from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class TimelineModel(Base):
    __tablename__ = "timeline"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    investment_project_id: Mapped[int]
    date: Mapped[date | None]
    value_long: Mapped[str | None]
    value_short: Mapped[str | None]

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "temp.monitoring_catalog.id",
            name="timeline_monitoring_id_fkey",
        )
    )
    monitoring: Mapped["MonitoringCatalogModel"] = relationship(  # noqa
        "MonitoringCatalogModel",
        lazy="selectin",
    )

    __table_args__ = ({"schema": "temp"},)
