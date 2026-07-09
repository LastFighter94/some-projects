from datetime import date
from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Text
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class OPKVInfoModel(Base):
    __tablename__ = "opkv_info"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    # Кластер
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
    # Месторождение
    subsoil_area: Mapped[str | None]
    # Ответственный РП
    responsible_name: Mapped[str | None]
    # Проектный МВЗ (ОКВ)
    mvz_cd: Mapped[str | None]
    # Наименование МВЗ
    mvz_name: Mapped[str | None]
    # Начало СМР ПЛАН
    smr_start_plan: Mapped[date | None] = mapped_column(Date, default=None)
    # Начало СМР ФАКТ\ПРОГНОЗ
    smr_start_fact: Mapped[date | None] = mapped_column(Date, default=None)
    # Окончание СМР и ПНР (основные работы) ПЛАН
    smr_end_plan: Mapped[date | None] = mapped_column(Date, default=None)
    # Окончание СМР и ПНР (основные работы) ФАКТ\ПРОГНОЗ
    smr_end_fact: Mapped[date | None] = mapped_column(Date, default=None)
    # Переход на КО ПЛАН
    ko_transition_plan: Mapped[date | None] = mapped_column(Date, default=None)
    # Переход на КО ФАКТ\ПРОГНОЗ
    ko_transition_fact: Mapped[date | None] = mapped_column(Date, default=None)
    # Дата технологического запуска
    date_tech_start: Mapped[date | None] = mapped_column(Date, default=None)
    # Статус
    status: Mapped[str | None]
    # Признак отклонения от сроков
    deviation_cd: Mapped[str | None]
    # Дата с учетом сдвига
    date_deviation: Mapped[date | None] = mapped_column(Date, default=None)
    # влияние на исполнение ПП
    affect_is: Mapped[bool | None]
    # Проблемные вопросы
    issue_txt: Mapped[str | None] = mapped_column(Text, default=None)
    # Причины невыполнения
    issue_reason_txt: Mapped[str | None] = mapped_column(Text, default=None)
    # Последствия
    consequences_txt: Mapped[str | None] = mapped_column(Text, default=None)
    # Виновный
    delinquent: Mapped[str | None]
    # Меры воздействия
    sanctions: Mapped[str | None] = mapped_column(Text, default=None)
    # Компенсирующие мероприятия
    acts: Mapped[str | None] = mapped_column(Text, default=None)
    # Ответственный за мероприятия
    acts_responsible: Mapped[str | None]
    # Срок
    acts_dt: Mapped[date | None] = mapped_column(Date, default=None)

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

    __table_args__ = ({"schema": "temp"},)

    def __repr__(self):
        return f"OPKVData({self.id=}, {self.created_at=}, {self.investment_project_id=}, {self.cluster=})"
