from datetime import datetime

from enums.project_gate import ProjectGate
from enums.project_type import ProjectType
from schemas import ConfBaseModel


class Project(ConfBaseModel):
    id: int
    name: str
    project_code: str
    mvz_code: str
    type: ProjectType
    gate: ProjectGate
    finished_plan: datetime | None
    plan_fact_days_delta: int = 0
    messages_count: int = 0
    assignments_count: int = 0


class ProjectsListResponse(ConfBaseModel):
    projects: list[Project]


class UpdateProject(ConfBaseModel):
    name: str | None = None
    type: ProjectType | None = None
    description: str | None = None
    gate: ProjectGate | None = None
    un_passport_file_id: int | None = None
