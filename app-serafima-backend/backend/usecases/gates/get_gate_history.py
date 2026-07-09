from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ProjectNotFound
from schemas.projects.checkpoint import (
    SingleCheckpointWithFileResponse,
)
from schemas.projects.gate_history import GateHistoryListResponse
from schemas.projects.gate_history import GateHistoryResponse


@dataclass
class GetGateHistoryByProjectUseCase:
    project_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> GateHistoryListResponse:
        with self.uow_manager as uow:
            project = uow.projects.get_by_id(self.project_id)
            if not project:
                raise ProjectNotFound

            history_list = uow.gates_history_grade.get_history_by_project(project.id)
            pydantic_objs = []

            for gate_history in history_list:
                checklist = uow.checklists.get_by_id(gate_history.checklist_id)

                checkpoints = []
                for checkpoint in checklist.checkpoints:
                    project_checkpoint = uow.projects_checkpoints.get_by_id(
                        project_id=gate_history.project_id, checkpoint_id=checkpoint.id
                    )
                    checkpoint.upload_data = project_checkpoint
                    checkpoints.append(
                        SingleCheckpointWithFileResponse.model_validate(checkpoint)
                    )

                gate_history.checkpoints = checkpoints

                pydantic_objs.append(GateHistoryResponse.model_validate(gate_history))

            return GateHistoryListResponse(gates_history=pydantic_objs)
