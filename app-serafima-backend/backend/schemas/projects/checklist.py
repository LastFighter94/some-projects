from datetime import datetime
from typing import Literal

from pydantic import Field

from enums.project_gate import ProjectGate
from models import ChecklistState
from schemas import ConfBaseModel


class CreateChecklistRequest(ConfBaseModel):
    gate: Literal[
        ProjectGate.TWO, ProjectGate.THREE, ProjectGate.FOUR, ProjectGate.FIVE
    ]
    name: str = Field(max_length=500)
    description: str


class UpdateChecklistRequest(ConfBaseModel):
    gate: Literal[
        ProjectGate.TWO, ProjectGate.THREE, ProjectGate.FOUR, ProjectGate.FIVE
    ] | None = None
    name: str | None = Field(max_length=500, default=None)
    description: str | None = None


class SingleChecklistResponse(ConfBaseModel):
    id: int
    gate: ProjectGate
    state: ChecklistState
    name: str
    description: str
    created_at: datetime
    updated_at: datetime


class ChecklistListResponse(ConfBaseModel):
    checklists: list[SingleChecklistResponse]


class UpdateChecklist(ConfBaseModel):
    gate: ProjectGate | None = None
    state: ChecklistState | None = None
    name: str | None = None
    description: str | None = None
