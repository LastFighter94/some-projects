from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class KPRDataModel(Base):
    __tablename__ = "kpr_data"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    row_id: Mapped[int] = mapped_column(Integer)
    operation_name: Mapped[str] = mapped_column(String)
    end_plan_dt: Mapped[datetime] = mapped_column(DateTime)
    operation_status: Mapped[str] = mapped_column(String, nullable=True, default=None)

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
            "row_id",
            "operation_name",
            "investment_project_id",
            name="kprdm_uniq_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"KPRDataModel({self.id=}, {self.operation_name=}, {self.percent_kin=})"
