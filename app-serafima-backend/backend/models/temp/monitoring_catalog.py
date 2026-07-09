from typing import TYPE_CHECKING

from sqlalchemy import Enum
from sqlalchemy import Index
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.monitoring_category import MonitoringCatalogCategoryEnum

if TYPE_CHECKING:
    from models.temp.parser_data import ParserDataModel
    from models.temp.factor_analysis import FactorAnalysisModel


class MonitoringCatalogModel(Base):
    __tablename__ = "monitoring_catalog"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    monitoring_cd: Mapped[str] = mapped_column(String(6))
    monitoring_num: Mapped[int] = mapped_column(Integer, nullable=True)
    monitoring_year: Mapped[int] = mapped_column(Integer)
    monitoring_abbr: Mapped[str | None] = mapped_column(String)
    full_name: Mapped[str | None] = mapped_column(String(255))
    category: Mapped[str | None] = mapped_column(
        String(32), Enum(MonitoringCatalogCategoryEnum)
    )

    parser_data: Mapped["ParserDataModel"] = relationship(
        "ParserDataModel", back_populates="monitoring"
    )
    factor_analysis: Mapped["FactorAnalysisModel"] = relationship(
        "FactorAnalysisModel", back_populates="monitoring"
    )

    __table_args__ = (
        UniqueConstraint(
            "monitoring_cd",
            "monitoring_year",
            "monitoring_num",
            name="unique_monitoring_catalog__constraint",
        ),
        Index(
            "unique_monitoring_catalog_null_num__constraint",
            "monitoring_cd",
            "monitoring_year",
            postgresql_where="monitoring_num IS NULL",
            unique=True,
        ),
        {"schema": "temp"},
    )

    def __str__(self):
        if self.full_name:
            return self.full_name
        if self.monitoring_num:
            return f"{self.monitoring_year} {self.monitoring_cd}-{self.monitoring_num}"
        return f"{self.monitoring_year} {self.monitoring_cd}"
