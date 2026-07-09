from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ChecklistNotFound
from schemas.projects.checkpoint import CheckpointsListResponse
from schemas.projects.checkpoint import SingleCheckpointResponse


@dataclass
class GetCheckpointsUseCase:
    checklist_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> CheckpointsListResponse:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(self.checklist_id)

            if checklist is None:
                raise ChecklistNotFound

            pydantic_objs = [
                SingleCheckpointResponse.model_validate(obj)
                for obj in checklist.checkpoints
            ]
            return CheckpointsListResponse(checkpoints=pydantic_objs)
