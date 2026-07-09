from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.project_gate import ProjectGate


class GateHistoryModel(Base):
    __tablename__ = "gate_history"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )

    checklist_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.checklists.id", ondelete="CASCADE"),
    )

    checklist: Mapped["ChecklistModel"] = relationship(  # noqa
        "ChecklistModel",
        lazy="selectin",
    )

    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.projects.id", ondelete="CASCADE"),
    )

    project: Mapped["ProjectModel"] = relationship("ProjectModel")  # noqa

    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="SET NULL"),
        nullable=True,
    )

    # Пользователь, который инициировал завершение этапа вручную
    created_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel",
        foreign_keys=[created_by_id],
        lazy="selectin",
    )

    responsible_user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="SET NULL"),
        nullable=True,
    )

    # Пользователь, который ответственный (подтверждающий) за этап
    responsible_user: Mapped["UserModel"] = relationship(  # noqa
        "UserModel",
        foreign_keys=[responsible_user_id],
        lazy="selectin",
    )

    gate: Mapped[ProjectGate] = mapped_column(
        postgresql.ENUM(
            ProjectGate,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )

    # Документ по Результату работ
    file_path: Mapped[str] = mapped_column(String(1000), nullable=True)
    file_name: Mapped[str] = mapped_column(String(255), nullable=True)

    # Фактическая дата завершения гейта
    accepted_gate_date: Mapped[datetime] = mapped_column(DateTime, nullable=True)

    # Отклонение от целевого графика в днях
    target_days_delta: Mapped[int] = mapped_column(Integer, nullable=True, default=0)

    # Причина отклонения
    cause_delta_text: Mapped[str] = mapped_column(String, nullable=True)

    # Корректирующие мероприятия. Пока не ясно, текст это или ссылка на что-то
    addon_actions: Mapped[str] = mapped_column(String, nullable=True)

    # Признак автоматического перехода проекта на новый этап
    is_auto_mode: Mapped[bool] = mapped_column(Boolean, default=False)

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"GateHistory(ID: {self.id}, Project: {self.project}, Gate: {self.gate})"
