from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import Float
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class NPVPlanForecastModel(Base):
    __tablename__ = "npv_plan_forecast"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    year: Mapped[int] = mapped_column(Integer, default=0)
    product: Mapped[str] = mapped_column(String)
    npv_approv: Mapped[float] = mapped_column(Float, default=None, nullable=True)
    npv_accum: Mapped[float] = mapped_column(Float, default=None, nullable=True)
    npv_approv_burn: Mapped[float] = mapped_column(Float, default=None, nullable=True)
    npv_approv_accum_burn: Mapped[float] = mapped_column(
        Float, default=None, nullable=True
    )
    npv_forecast: Mapped[float] = mapped_column(Float, default=None, nullable=True)
    npv_accum_forecast: Mapped[float] = mapped_column(
        Float, default=None, nullable=True
    )
    npv_forecast_burn: Mapped[float] = mapped_column(Float, default=None, nullable=True)
    npv_accum_forecast_burn: Mapped[float] = mapped_column(
        Float, default=None, nullable=True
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
            "year",
            "product",
            "investment_project_id",
            name="npv_uniq_constraint",
        ),
        {"schema": "temp"},
    )

    def __repr__(self):
        return f"TempNPVPlanForecastModel({self.id=}, {self.year=}, {self.investment_project_id=})"
