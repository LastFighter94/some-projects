from __future__ import annotations

from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models import ProjectModel
    from models.projects.checklists import ChecklistModel
    from models.projects.projects_checkpoints import ProjectCheckpointModel
    from models.projects.checklists_checkpoints import ChecklistCheckpointModel


class CheckpointModel(Base):
    __tablename__ = "checkpoints"

    # fields
    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(500))
    description: Mapped[str]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    # relations
    projects: Mapped[List[ProjectModel]] = relationship(
        secondary="serafima.projects_checkpoints",
        back_populates="checkpoints",
        lazy="subquery",
        overlaps="projects_checkpoints",
    )
    projects_checkpoints: Mapped[List[ProjectCheckpointModel]] = relationship(
        "ProjectCheckpointModel",
        back_populates="checkpoint",
        lazy="subquery",
        overlaps="projects",
    )
    checklists: Mapped[List[ChecklistModel]] = relationship(
        secondary="serafima.checklists_checkpoints",
        back_populates="checkpoints",
        lazy="subquery",
        overlaps="checklists_checkpoints",
    )
    checklists_checkpoints: Mapped[List[ChecklistCheckpointModel]] = relationship(
        "ChecklistCheckpointModel",
        back_populates="checkpoint",
        lazy="subquery",
        overlaps="checklists",
    )

    __table_args__ = {"schema": "serafima"}
