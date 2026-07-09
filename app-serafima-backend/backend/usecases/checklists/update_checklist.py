from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ChecklistNotDraft
from exceptions.api import ChecklistNotFound
from models import ChecklistState
from schemas.projects.checklist import SingleChecklistResponse
from schemas.projects.checklist import UpdateChecklistRequest


@dataclass
class UpdateChecklistUseCase:
    checklist_id: int
    data_to_update: UpdateChecklistRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleChecklistResponse:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(self.checklist_id)

            if checklist is None:
                raise ChecklistNotFound

            if checklist.state != ChecklistState.DRAFT:
                raise ChecklistNotDraft

            data_to_update = self.data_to_update.model_dump(exclude_unset=True)

            for attr_name, value in data_to_update.items():
                setattr(checklist, attr_name, value)

            uow.checklists.update(checklist)

            return SingleChecklistResponse.model_validate(checklist)
