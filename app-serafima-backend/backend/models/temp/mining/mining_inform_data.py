from datetime import date

from sqlalchemy import BigInteger
from sqlalchemy import Float
from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class MiningInformDataModel(Base):
    __tablename__ = "mining_inform_data"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    group_id: Mapped[int] = mapped_column(
        ForeignKey("temp.mining_inform_group.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    group: Mapped["MiningInformGroupModel"] = relationship(  # noqa
        "MiningInformGroupModel", foreign_keys=[group_id]
    )

    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        "InvestmentProjectModel", foreign_keys=[investment_project_id]
    )
    # Показатели премирования
    bonus_indicators: Mapped[str | None]
    # Размер премии
    bonus_size: Mapped[str | None]
    # ед. изм.
    unit_ism: Mapped[str | None]
    # Процент премирования
    bonus_percentage: Mapped[float] = mapped_column(Float, default=0)
    # План
    plan: Mapped[str | None]
    # Факт
    fact: Mapped[str | None]
    # Выполнение, %
    completion_percentage: Mapped[float] = mapped_column(Float, default=0)
    # Ответственный 1
    responsible_user_1: Mapped[str | None]
    # Причины невыполнения
    reasons_not_execution: Mapped[str | None]
    # Применение дисциплинарного наказания: ФИО
    punishment_id_user: Mapped[str | None]
    # Применение дисциплинарного наказания: % снижения премии
    percentage_reduction: Mapped[float] = mapped_column(Float, default=0)
    # Извлеченные уроки
    lessons_learned: Mapped[str | None]
    # Мероприятия по рез.извлеченных уроков
    events_lessons_learned: Mapped[str | None]
    # Ответственный 2
    responsible_user_2: Mapped[str | None]
    # Срок
    validity_period_1: Mapped[date | None]
    # Мероприятия направленные на компенсацию невыполнения показателя
    compensatory_measures: Mapped[str | None]
    # Ответственный 3
    responsible_user_3: Mapped[str | None]
    # Срок
    validity_period_2: Mapped[date | None]
    # Примечание
    note: Mapped[str | None]

    __table_args__ = {"schema": "temp"}

    def __repr__(self):
        return f"MiningInformDataModel({self.id=}, {self.note=})"
