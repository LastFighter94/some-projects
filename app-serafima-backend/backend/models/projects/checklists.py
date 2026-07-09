from __future__ import annotations

from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.checklist_state import ChecklistState
from enums.project_gate import ProjectGate
from models.projects.gate_history import GateHistoryModel

if TYPE_CHECKING:
    from models.projects.checkpoints import CheckpointModel
    from models.projects.checklists_checkpoints import ChecklistCheckpointModel


class ChecklistModel(Base):
    __tablename__ = "checklists"

    # fields
    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    gate: Mapped[ProjectGate] = mapped_column(
        postgresql.ENUM(
            ProjectGate,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    state: Mapped[ChecklistState] = mapped_column(
        postgresql.ENUM(
            ChecklistState,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    name: Mapped[str] = mapped_column(String(500))
    description: Mapped[str]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    # relations
    checkpoints: Mapped[List[CheckpointModel]] = relationship(
        secondary="serafima.checklists_checkpoints",
        back_populates="checklists",
        lazy="subquery",
        overlaps="checklists_checkpoints",
    )
    checklists_checkpoints: Mapped[List[ChecklistCheckpointModel]] = relationship(
        "ChecklistCheckpointModel",
        back_populates="checklist",
        overlaps="checkpoints",
    )
    gates_history: Mapped["GateHistoryModel"] = relationship(  # noqa
        "GateHistoryModel", back_populates="checklist"
    )

    __table_args__ = (
        UniqueConstraint(
            "gate",
            "name",
            name="gate__name__constraint",
        ),
        {"schema": "serafima"},
    )
