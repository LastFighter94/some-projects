from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ChecklistNotDraft
from exceptions.api import ChecklistNotFound
from models import ChecklistState
from schemas.projects.checkpoint import CreateCheckpointRequest
from schemas.projects.checkpoint import SingleCheckpointResponse


@dataclass
class CreateCheckpointUseCase:
    checklist_id: int
    creation_data: CreateCheckpointRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleCheckpointResponse:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(self.checklist_id)

            if checklist is None:
                raise ChecklistNotFound

            if checklist.state != ChecklistState.DRAFT:
                raise ChecklistNotDraft

            new_checkpoint = uow.checkpoints.create(**self.creation_data.model_dump())
            uow.checklists.add_checkpoints(checklist, checkpoints=(new_checkpoint,))

            return SingleCheckpointResponse.model_validate(new_checkpoint)
