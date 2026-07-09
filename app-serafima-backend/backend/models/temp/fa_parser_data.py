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
from models.temp.monitoring_catalog import MonitoringCatalogModel


class FactorAnalysisParserDataModel(Base):
    __tablename__ = "fa_parser_data"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    category: Mapped[str | None] = mapped_column(String(255))
    value: Mapped[float | None]
    start_value: Mapped[float | None]
    comment: Mapped[str | None]
    endpoint_code: Mapped[str | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    updated_by_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.users.id",
            name="fa_parser_data__updated_by_id_fkey",
        )
    )

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            name="fa_parser_data__investment_project_id_fkey",
        )
    )

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "temp.monitoring_catalog.id",
            name="fa_parser_data__monitoring_id_fkey",
        )
    )

    monitoring: Mapped["MonitoringCatalogModel"] = relationship(  # noqa
        "MonitoringCatalogModel",
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        "InvestmentProjectModel",
        back_populates="fa_parser_data",
    )
    updated_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel",
        foreign_keys=[updated_by_id],
        back_populates="fa_parser_data",
    )

    __table_args__ = (
        UniqueConstraint(
            "investment_project_id",
            "monitoring_id",
            "category",
            name="fa_parser_data__constraint",
        ),
        {"schema": "temp"},
    )
