from datetime import datetime

from enums.project_gate import ProjectGate
from schemas import ConfBaseModel
from schemas.projects.checklist import SingleChecklistResponse
from schemas.projects.checkpoint import (
    SingleCheckpointWithFileResponse,
)
from schemas.projects.project import Project
from schemas.users.user import AuthUserWithId


class GateHistoryBaseData(ConfBaseModel):
    checklist: SingleChecklistResponse | None
    project: Project | None
    created_by: AuthUserWithId | None = None
    responsible_user: AuthUserWithId | None = None
    gate: ProjectGate | None = None
    accepted_gate_date: datetime | None = None
    target_days_delta: int | None = None
    cause_delta_text: str | None = None
    addon_actions: str | None = None
    file_path: str | None = None
    file_name: str | None = None
    is_auto_mode: bool = False


class GateHistoryResponse(GateHistoryBaseData):
    id: int | None
    checkpoints: list[SingleCheckpointWithFileResponse]
    created_at: datetime | None
    updated_at: datetime | None


class GateHistoryCreate(GateHistoryBaseData):
    project_id: int
    checklist_id: int


class GateHistoryListResponse(ConfBaseModel):
    gates_history: list[GateHistoryResponse] | None


class CloseGateResponse(ConfBaseModel):
    project_id: int
    checklist_id: int
    file_name: str
