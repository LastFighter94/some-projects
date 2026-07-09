from datetime import date
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel
    from models.temp.monitoring_catalog import MonitoringCatalogModel


class FactorAnalysisModel(Base):
    __tablename__ = "factor_analysis"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    field: Mapped[str | None]
    parameter: Mapped[str | None]
    value_date: Mapped[date | None] = mapped_column(Date)
    calculation_result: Mapped[float | None]
    comment_calc: Mapped[str | None]
    metric: Mapped[str | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            name="fk_factor_analysis_investment_project",
        )
    )
    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.monitoring_catalog.id", name="fk_factor_analysis_monitoring")
    )

    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="factor_analysis"
    )
    monitoring: Mapped["MonitoringCatalogModel"] = relationship(
        "MonitoringCatalogModel", back_populates="factor_analysis"
    )

    __table_args__ = (
        UniqueConstraint(
            "field",
            "parameter",
            "value_date",
            "metric",
            name="uq_factor_analysis_field_parameter_value_date_metric",
        ),
        {"schema": "temp"},
    )
