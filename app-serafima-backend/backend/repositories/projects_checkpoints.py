from dataclasses import dataclass
from typing import Iterable

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy.orm import Session

from models import ProjectCheckpointModel


@dataclass
class SyncProjectsCheckpointsRepository:
    session: Session

    def create(
        self,
        project_id: int,
        checkpoint_id: int,
        user_id: int,
        file_path: str,
        file_name: str,
    ) -> ProjectCheckpointModel:
        new_obj = ProjectCheckpointModel(
            project_id=project_id,
            checkpoint_id=checkpoint_id,
            completed_by_user_id=user_id,
            file_path=file_path,
            file_name=file_name,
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

    def get_number_checkpoints_for_projects(self):
        stmt = select(
            ProjectCheckpointModel.project_id,
            func.count(ProjectCheckpointModel.checkpoint_id).label("checkpoint_count"),
        ).group_by(ProjectCheckpointModel.project_id)

        result = self.session.execute(stmt).all()
        return {project_id: checkpoint_count for project_id, checkpoint_count in result}

    def get_project_that_have_all_checkpoints(
        self, checkpoint_ids: Iterable[int]
    ) -> tuple[int]:
        num_checkpoints = len(set(checkpoint_ids))

        # Первый запрос для получения идентификаторов проектов, у которых есть все чек-поинты
        stmt = (
            select(ProjectCheckpointModel.project_id)
            .where(ProjectCheckpointModel.checkpoint_id.in_(checkpoint_ids))
            .group_by(ProjectCheckpointModel.project_id)
            .having(func.count(ProjectCheckpointModel.checkpoint_id) == num_checkpoints)
        )

        project_ids = [row[0] for row in self.session.execute(stmt).all()]

        if not project_ids:
            return ()

        return tuple(project_ids)
