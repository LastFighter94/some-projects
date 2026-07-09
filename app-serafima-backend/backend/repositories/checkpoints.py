from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from models import ChecklistModel
from models import CheckpointModel


@dataclass
class SyncCheckpointsRepository:
    session: Session

    def create(self, name: str, description: str) -> ChecklistModel:
        new_obj = CheckpointModel(
            name=name,
            description=description,
        )
        self.session.add(new_obj)
        self.session.flush()
        return new_obj

    def get_by_id(self, checkpoint_id: int) -> CheckpointModel | None:
        stmt = select(CheckpointModel).where(CheckpointModel.id == checkpoint_id)
        obj = self.session.execute(stmt).scalar_one_or_none()

        return obj

    def update(self, checkpoint: CheckpointModel) -> None:
        self.session.add(checkpoint)
