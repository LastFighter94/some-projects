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


class MTODataModel(Base):
    __tablename__ = "mto_data"
    __bind_key__ = "serafima"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    project_cd: Mapped[str | None] = mapped_column(String, default=None)
    project_name: Mapped[str | None] = mapped_column(String, default=None)
    mvz_object_id: Mapped[int | None] = mapped_column(Integer, default=None)
    mvz: Mapped[str | None] = mapped_column(String, default=None)
    mvz_cd: Mapped[str | None] = mapped_column(String, default=None)
    meausure_unit_cd: Mapped[str | None] = mapped_column(String, default=None)
    percent_plan: Mapped[float | None] = mapped_column(Float, default=None)
    percent_fact: Mapped[float | None] = mapped_column(Float, default=None)
    amount_plan: Mapped[float | None] = mapped_column(Float, default=None)
    amount_fact: Mapped[float | None] = mapped_column(Float, default=None)
    amount_total: Mapped[float | None] = mapped_column(Float, default=None)

    nomenclature_id: Mapped[int | None] = mapped_column(  # noqa
        ForeignKey("serafima.nomenclature.id", ondelete="SET NULL"),
        nullable=True,
    )
    nomenclature: Mapped["NomenclatureModel"] = relationship(  # noqa
        foreign_keys=[nomenclature_id],
        uselist=False,
        lazy="selectin",
    )

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE")
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        foreign_keys=[investment_project_id],
        uselist=False,
        lazy="selectin",
    )

    __table_args__ = (
        UniqueConstraint(
            "nomenclature_id",
            "mvz",
            "mvz_cd",
            "meausure_unit_cd",
            name="mto_data_uniq_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"MTOData({self.id=})"
