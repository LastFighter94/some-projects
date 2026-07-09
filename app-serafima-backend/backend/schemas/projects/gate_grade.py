from enums.project_gate import ProjectGate
from schemas import ConfBaseModel
from schemas.projects.project import Project


class GateGradeBaseData(ConfBaseModel):
    grade_value: int | None = None
    gate: ProjectGate
    project: Project


class GateGradeResponse(GateGradeBaseData):
    id: int | None


class GateGradeUpsert(GateGradeBaseData):
    pass
