from datetime import date

from sqlalchemy import DateTime
from sqlalchemy import Enum
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base
from enums.total_production import OilProductionEnum


class TotalProductionModel(Base):
    __tablename__ = "total_production"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    monitoring_version: Mapped[str | None] = mapped_column(String(16))
    investment_project_id: Mapped[int | None]
    month_year: Mapped[str | None] = mapped_column(String(16))
    value: Mapped[float | None]
    created_at: Mapped[date] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[date] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    category: Mapped[str] = mapped_column(String(32), Enum(OilProductionEnum))
    deposit: Mapped[str | None] = mapped_column(String(32))

    __table_args__ = (
        UniqueConstraint(
            "investment_project_id",
            "month_year",
            "monitoring_version",
            "category",
            "deposit",
            name="total_production_unique__constraint",
        ),
        {"schema": "temp"},
    )
