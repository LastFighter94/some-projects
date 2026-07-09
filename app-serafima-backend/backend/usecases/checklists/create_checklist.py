from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from models import ChecklistState
from schemas.projects.checklist import CreateChecklistRequest
from schemas.projects.checklist import SingleChecklistResponse


@dataclass
class CreateChecklistUseCase:
    creation_data: CreateChecklistRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleChecklistResponse:
        with self.uow_manager as uow:
            created_checklist = uow.checklists.create(
                gate=self.creation_data.gate,
                name=self.creation_data.name,
                description=self.creation_data.description,
                state=ChecklistState.DRAFT,
            )
            return SingleChecklistResponse.model_validate(created_checklist)
