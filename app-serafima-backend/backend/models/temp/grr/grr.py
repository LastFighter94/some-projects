from datetime import date
from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class GRRModel(Base):
    __tablename__ = "grr"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    cluster_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.clusters.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    cluster: Mapped["ClusterModel"] = relationship(  # noqa
        foreign_keys=[cluster_id],
        uselist=False,
        lazy="selectin",
    )

    season_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.grr_season.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    season: Mapped["GRRSeasonModel"] = relationship(  # noqa
        foreign_keys=[season_id],
        uselist=False,
        lazy="selectin",
    )

    work_type_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.grr_work_type.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    work_type: Mapped["GRRWorkTypeModel"] = relationship(  # noqa
        foreign_keys=[work_type_id],
        uselist=False,
        lazy="selectin",
    )

    status_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.grr_status.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    status: Mapped["GRRStatusModel"] = relationship(  # noqa
        foreign_keys=[status_id],
        uselist=False,
        lazy="selectin",
    )

    work_name_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.grr_work_name.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    work_name: Mapped["GRRWorkNameModel"] = relationship(  # noqa
        foreign_keys=[work_name_id],
        uselist=False,
        lazy="selectin",
    )

    # Ссылка на КГИС
    kgis_url: Mapped[str | None]
    # Объем работ
    work_amt: Mapped[float | None]
    # Ответственный
    responsible: Mapped[str | None]
    # Начало плана
    plan_start: Mapped[date | None]
    # Окончание плана
    plan_end: Mapped[date | None]
    # Начало факт
    fact_start: Mapped[date | None]
    # Окончание факт
    fact_end: Mapped[date | None]
    # Год
    year: Mapped[int | None]
    # Значение за год
    value: Mapped[float | None]
    # Описание работ
    work_description: Mapped[str | None]
    # Причины смещения
    lag_description: Mapped[str | None]
    # Участок недр
    subsoil_area: Mapped[str | None]

    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        foreign_keys=[investment_project_id],
        uselist=False,
        lazy="selectin",
    )

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.monitoring_catalog.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    monitoring: Mapped["MonitoringCatalogModel"] = relationship(  # noqa
        "MonitoringCatalogModel",
        foreign_keys=[monitoring_id],
        uselist=False,
        lazy="selectin",
    )

    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE")
    )
    created_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[created_by_id]
    )

    __table_args__ = ({"schema": "temp"},)

    def __repr__(self):
        return f"GRRModel({self.id=}, {self.created_at=}, {self.investment_project_id=}, {self.cluster=})"
