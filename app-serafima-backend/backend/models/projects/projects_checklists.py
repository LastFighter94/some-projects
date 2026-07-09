from __future__ import annotations

from datetime import datetime

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class ProjectChecklistModel(Base):
    __tablename__ = "projects_checklists"

    project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.projects.id", ondelete="CASCADE"), primary_key=True
    )
    checklist_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.checklists.id", ondelete="CASCADE"), primary_key=True
    )
    completed_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    __table_args__ = {"schema": "serafima"}
