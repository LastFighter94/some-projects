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


class PirSmrModel(Base):
    __tablename__ = "a3-pir_smr"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    object_id: Mapped[int | None]
    project_code: Mapped[str | None] = mapped_column(String(32))
    name: Mapped[str | None] = mapped_column(String(255))
    mvz_object_id: Mapped[int | None]
    mvz: Mapped[str | None] = mapped_column(String(255))
    mvz_project_id: Mapped[str | None] = mapped_column(String(32))
    plan_pir: Mapped[str | None] = mapped_column(String(255))
    fact_pir: Mapped[str | None] = mapped_column(String(255))
    plan_mto: Mapped[str | None] = mapped_column(String(255))
    fact_mto: Mapped[str | None] = mapped_column(String(255))
    plan_smr: Mapped[str | None] = mapped_column(String(255))
    fact_smr: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id", name="fk_pir_smr_investment_project_id"
        )
    )

    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="pir_smr"
    )

    __table_args__ = (
        UniqueConstraint(
            "project_code",
            "mvz",
            name="pir_smr_mvz_project_code__constraint",
        ),
        {"schema": "temp"},
    )
