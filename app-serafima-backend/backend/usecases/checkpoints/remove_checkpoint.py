from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ChecklistNotDraft
from exceptions.api import ChecklistNotFound
from models import ChecklistState


@dataclass
class RemoveCheckpointsUseCase:
    checklist_id: int
    checkpoint_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> None:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(self.checklist_id)

            if checklist is None:
                raise ChecklistNotFound

            if checklist.state != ChecklistState.DRAFT:
                raise ChecklistNotDraft

            checkpoint = uow.checkpoints.get_by_id(self.checkpoint_id)

            if checkpoint is None:
                return None

            uow.checklists.remove_checkpoints(checklist, checkpoints=(checkpoint,))
