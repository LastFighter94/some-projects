from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.projects.projects import ProjectModel
    from models.projects.checkpoints import CheckpointModel
    from models.users_access.users import UserModel


class ProjectCheckpointModel(Base):
    __tablename__ = "projects_checkpoints"

    # fields
    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.projects.id", ondelete="CASCADE"), primary_key=True
    )
    checkpoint_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.checkpoints.id", ondelete="CASCADE"), primary_key=True
    )
    completed_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    completed_by_user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="SET NULL")
    )
    file_path: Mapped[str] = mapped_column(String(1000))
    file_name: Mapped[str] = mapped_column(String(255))

    # relation
    project: Mapped[ProjectModel] = relationship(
        "ProjectModel",
        back_populates="projects_checkpoints",
        overlaps="projects,checkpoints",
    )
    checkpoint: Mapped["CheckpointModel"] = relationship(
        "CheckpointModel",
        back_populates="projects_checkpoints",
        overlaps="projects,checkpoints",
    )
    completed_by_user: Mapped[UserModel] = relationship(
        "UserModel", back_populates="projects_checkpoints", lazy="subquery"
    )

    __table_args__ = {"schema": "serafima"}
