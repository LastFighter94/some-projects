from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from models import ProjectChecklistModel
from models import ProjectCheckpointModel


@dataclass
class SyncProjectsChecklistsRepository:
    session: Session

    def create(
        self,
        project_id: int,
        checklist_id: int,
    ) -> ProjectChecklistModel:
        new_obj = ProjectChecklistModel(
            project_id=project_id,
            checklist_id=checklist_id,
        )
        self.session.add(new_obj)
        self.session.flush()
        return new_obj

    def get_by_id(
        self, project_id: int, checkpoint_id: int
    ) -> ProjectCheckpointModel | None:
        stmt = select(ProjectCheckpointModel).where(
            ProjectCheckpointModel.project_id == project_id,
            ProjectCheckpointModel.checkpoint_id == checkpoint_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def get_checklists_by_project_id(self, project_id: int) -> list[int]:
        stmt = (
            select(ProjectChecklistModel)
            .join(
                ProjectCheckpointModel,
                ProjectChecklistModel.project_id == ProjectCheckpointModel.project_id,
            )
            .where(
                ProjectCheckpointModel.project_id == project_id,
            )
        )
        result = []
        for item in self.session.execute(stmt).unique().all():
            result.append(item[0].checklist_id)
        return result
