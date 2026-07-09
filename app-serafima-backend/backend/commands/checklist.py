from __future__ import annotations

from dataclasses import dataclass
from typing import TYPE_CHECKING

from commands import DomainCommand
from database.unit_of_work import SyncUnitOfWork
from enums.checklist_state import ChecklistState


if TYPE_CHECKING:
    from database.unit_of_work import SyncUnitOfWork
    from models.projects.checklists import ChecklistModel
    from enums.project_gate import ProjectGate


@dataclass
class UpdateChecklistStateCommand(DomainCommand):
    checklist: ChecklistModel

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        uow.checklists.update(self.checklist)


@dataclass
class ArchiveActiveChecklistsForGateCommand(DomainCommand):
    gate: ProjectGate
    checklist_to_exclude: ChecklistModel

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        checklists_to_archive = uow.checklists.get_all(
            state=ChecklistState.ACTIVE, gate=self.gate
        )
        if not checklists_to_archive:
            return None

        checklists_to_archive = [
            checklist
            for checklist in checklists_to_archive
            if checklist.id != self.checklist_to_exclude.id
        ]

        for checklist in checklists_to_archive:
            checklist.state = ChecklistState.ARCHIVE

        uow.checklists.update_batch(checklists_to_archive)
