from datetime import date
from datetime import datetime
from enum import StrEnum

from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import Enum
from sqlalchemy import Float
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.oil_stock import OilStockCategoryEnum


class DataType(StrEnum):
    PLAN = "План"
    FACT = "Факт"


class OilStockMovementModel(Base):
    __tablename__ = "oil_stock_movement_month"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    action_date: Mapped[date] = mapped_column(Date)
    data_type: Mapped[DataType] = mapped_column(
        postgresql.ENUM(
            DataType, values_callable=lambda x: [e.value for e in x], schema="serafima"
        )
    )
    category: Mapped[str | None] = mapped_column(String(16), Enum(OilStockCategoryEnum))
    year: Mapped[int] = mapped_column(Integer, default=0)
    p1: Mapped[float] = mapped_column(Float, default=0)
    p2: Mapped[float] = mapped_column(Float, default=0)
    p3: Mapped[float] = mapped_column(Float, default=0)
    p4: Mapped[float] = mapped_column(Float, default=0)
    summ: Mapped[float] = mapped_column(Float, default=0)
    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE", name="osm_user_id_fkey")
    )

    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE")
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        foreign_keys=[investment_project_id],
        uselist=False,
        lazy="selectin",
    )

    __table_args__ = (
        UniqueConstraint(
            "action_date",
            "data_type",
            "year",
            "investment_project_id",
            "category",
            name="osm_uniq_constraint",
        ),
        {"schema": "temp"},
    )

    def __repr__(self):
        return f"TempOilStockMovement({self.id=}, {self.data_type=}, {self.year=}, {self.summ=})"
