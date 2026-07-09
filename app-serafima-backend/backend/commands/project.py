from __future__ import annotations

from dataclasses import dataclass
from typing import TYPE_CHECKING

from commands import DomainCommand


if TYPE_CHECKING:
    from database.unit_of_work import SyncUnitOfWork
    from models.projects.projects import ProjectModel


@dataclass
class CreateProjectChecklistCommand(DomainCommand):
    project_id: int
    checklist_id: int

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        uow.projects_checklists.create(
            project_id=self.project_id, checklist_id=self.checklist_id
        )


@dataclass
class UpdateProjectCommand(DomainCommand):
    project: ProjectModel

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        uow.projects.update(self.project)
