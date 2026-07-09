import pytest
from sqlalchemy import select

from models.projects.checklists_checkpoints import ChecklistCheckpointModel
from models.projects.checkpoints import CheckpointModel
from models.projects.projects_checkpoints import ProjectCheckpointModel
from settings import config


@pytest.fixture
def sync_get_checkpoints_on_checklist(session):
    def inner(checklist_id: str) -> list[CheckpointModel]:
        stmt = (
            select(CheckpointModel)
            .join(
                ChecklistCheckpointModel,
                ChecklistCheckpointModel.checkpoint_id == CheckpointModel.id,
            )
            .where(ChecklistCheckpointModel.checklist_id == checklist_id)
        )
        checkpoints = session.execute(stmt).scalars().all()
        return checkpoints

    return inner


@pytest.fixture
def sync_get_checkpoint_by_id(session):
    def inner(checkpoint_id: int) -> CheckpointModel:
        stmt = select(CheckpointModel).where(CheckpointModel.id == checkpoint_id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner


@pytest.fixture
def mock_upload_checkpoints_directory(tmpdir, monkeypatch):
    upload_dir = tmpdir.mkdir("uploads").mkdir("checkpoints")
    monkeypatch.setattr(config, "CHECKPOINT_FILES_UPLOAD_DIRECTORY", str(upload_dir))
    return upload_dir


@pytest.fixture
def sync_get_project_checkpoint(session):
    def inner(project_id: int, checkpoint_id: int) -> ProjectCheckpointModel:
        stmt = select(ProjectCheckpointModel).where(
            ProjectCheckpointModel.project_id == project_id,
            ProjectCheckpointModel.checkpoint_id == checkpoint_id,
        )
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
