from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ProjectNotFound
from schemas.projects.gate_grade import GateGradeResponse


@dataclass
class GetGateGradeForProjectUseCase:
    project_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> GateGradeResponse:
        with self.uow_manager as uow:
            project = uow.projects.get_by_id(self.project_id)
            if not project:
                raise ProjectNotFound

            gate_grade = uow.gates_history_grade.get_gate_grade_by_project(project.id)
            return GateGradeResponse.model_validate(gate_grade)
