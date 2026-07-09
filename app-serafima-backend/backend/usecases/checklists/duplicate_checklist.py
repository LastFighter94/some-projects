from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from enums.checklist_state import ChecklistState
from exceptions.api import ChecklistNotFound
from schemas.projects.checklist import SingleChecklistResponse


@dataclass
class DuplicateChecklistUseCase:
    checklist_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleChecklistResponse:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(
                self.checklist_id, with_checkpoints=True
            )
            if not checklist:
                raise ChecklistNotFound

            duplicate = uow.checklists.create(
                gate=checklist.gate,
                name=f"Копия_{checklist.name}",
                description=checklist.description,
                state=ChecklistState.DRAFT,
            )

            # Загружаем созданный дубликат чек-листа с relationship checkpoints
            # для добавления чек-пойнтов
            duplicate = uow.checklists.get_by_id(duplicate.id, with_checkpoints=True)
            uow.checklists.add_checkpoints(
                checklist=duplicate, checkpoints=checklist.checkpoints
            )

        return SingleChecklistResponse.model_validate(duplicate)
