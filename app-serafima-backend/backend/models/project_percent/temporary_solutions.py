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
from models import InvestmentProjectModel

if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel


class TemporarySolutionsModel(Base):
    __tablename__ = "Primavera_temporary_solutions"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    project_code: Mapped[str | None] = mapped_column(String(32))
    name: Mapped[str | None] = mapped_column(String(255))
    plan: Mapped[str | None] = mapped_column(String(255))
    fact: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            name="fk_temp_solutions_investment_project_id",
        )
    )

    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="temporary_solutions"
    )

    __table_args__ = (
        UniqueConstraint(
            "project_code",
            name="temp_solutions_project_code__constraint",
        ),
        {"schema": "temp"},
    )
