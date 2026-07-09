from __future__ import annotations

from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.project_gate import ProjectGate


class GateGradeClassModel(Base):
    """Гейты - класс оценки для проекта (карточки)"""

    __tablename__ = "gate_grade_class"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    grade_value: Mapped[int] = mapped_column(Integer, nullable=True, default=None)
    gate: Mapped[ProjectGate] = mapped_column(
        postgresql.ENUM(
            ProjectGate,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.projects.id", ondelete="CASCADE")
    )
    project: Mapped["ProjectModel"] = relationship(  # noqa
        foreign_keys=[project_id],
        uselist=False,
        lazy="selectin",
    )

    __table_args__ = (
        UniqueConstraint(
            "project_id",
            name="gate_grade_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"GateGradeClass({self.project_id=}, {self.grade_value=}, {self.gate=})"
