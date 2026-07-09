from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from enums.project_gate import ProjectGate
from models import ChecklistState
from schemas.projects.checklist import ChecklistListResponse
from schemas.projects.checklist import SingleChecklistResponse


@dataclass
class GetChecklistsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(
        self, gate: ProjectGate | None = None, state: ChecklistState | None = None
    ) -> ChecklistListResponse:
        with self.uow_manager as uow:
            model_objs = uow.checklists.get_all(state=state, gate=gate)
            pydantic_objs = [
                SingleChecklistResponse.model_validate(obj) for obj in model_objs
            ]
            return ChecklistListResponse(checklists=pydantic_objs)
