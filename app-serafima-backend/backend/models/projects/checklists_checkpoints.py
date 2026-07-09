from __future__ import annotations

from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models import CheckpointModel
    from models import ChecklistModel


class ChecklistCheckpointModel(Base):
    __tablename__ = "checklists_checkpoints"

    # fields
    checklist_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.checklists.id", ondelete="CASCADE"), primary_key=True
    )
    checkpoint_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.checkpoints.id", ondelete="CASCADE"), primary_key=True
    )

    # relations
    checklist: Mapped[ChecklistModel] = relationship(
        "ChecklistModel",
        back_populates="checklists_checkpoints",
        overlaps="checklists,checkpoints",
    )
    checkpoint: Mapped[CheckpointModel] = relationship(
        "CheckpointModel",
        back_populates="checklists_checkpoints",
        overlaps="checklists,checkpoints",
    )

    __table_args__ = {"schema": "serafima"}
