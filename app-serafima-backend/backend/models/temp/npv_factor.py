from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class NPVFactorModel(Base):
    __tablename__ = "NPV_Factor_change"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    monitoring_version: Mapped[str | None]
    investment_project_id: Mapped[int]
    product: Mapped[str] = mapped_column(String(255))
    npv_approve: Mapped[float | None]
    npv_predict: Mapped[float | None]
    components: Mapped[float | None]
    capex_infra: Mapped[float | None]
    opex_thionol: Mapped[float | None]
    thionol_growth: Mapped[float | None]
    capex_drilling: Mapped[float | None]
    ndd: Mapped[float | None]
    ndpi: Mapped[float | None]
    macro_params: Mapped[float | None]
    extraction: Mapped[float | None]
    other: Mapped[float | None]
    npv_approve_burn: Mapped[float | None]

    __table_args__ = (
        UniqueConstraint(
            "monitoring_version",
            "investment_project_id",
            "product",
            name="unique_moni_version_invest_project_id_product__constraint",
        ),
        {"schema": "temp"},
    )
