from __future__ import annotations

from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.project_gate import ProjectGate
from enums.project_type import ProjectType


if TYPE_CHECKING:
    from models import CheckpointModel, ProjectCheckpointModel, OperationModel
    from models import InvestmentProjectModel
    from models.projects.gate_history import GateHistoryModel


class ProjectModel(Base):
    __tablename__ = "projects"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255))
    project_code: Mapped[str] = mapped_column(String(20))
    mvz_code: Mapped[str] = mapped_column(String(20))
    type: Mapped[ProjectType] = mapped_column(
        postgresql.ENUM(
            ProjectType,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    description: Mapped[str] = mapped_column(String, nullable=True)
    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE")
    )
    gate: Mapped[ProjectGate] = mapped_column(
        postgresql.ENUM(
            ProjectGate,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    un_passport_file_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.un_passport_files.id", ondelete="SET NULL"), nullable=True
    )
    finished_plan: Mapped[datetime] = mapped_column(Date, nullable=True)
    plan_fact_days_delta: Mapped[int] = mapped_column(Integer, nullable=True, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    # relationships
    investment_project: Mapped[InvestmentProjectModel] = relationship(
        back_populates="projects"
    )
    checkpoints: Mapped[List[CheckpointModel]] = relationship(
        secondary="serafima.projects_checkpoints",
        back_populates="projects",
        overlaps="projects_checkpoints",
        lazy="selectin",
    )
    projects_checkpoints: Mapped[List[ProjectCheckpointModel]] = relationship(
        "ProjectCheckpointModel",
        overlaps="checkpoints",
        back_populates="project",
    )

    operations: Mapped[list["OperationModel"]] = relationship(
        "OperationModel", back_populates="project"
    )

    gates_history: Mapped[list["GateHistoryModel"]] = relationship(  # noqa
        "GateHistoryModel", back_populates="project"
    )

    __table_args__ = (
        UniqueConstraint(
            "project_code",
            "mvz_code",
            name="project_code__mvz_code__constrain",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"Project(ID: {self.id}, name: {self.name}, project_code: {self.project_code})"
