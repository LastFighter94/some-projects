import pytest
from sqlalchemy import select

from models.projects.checklists import ChecklistModel
from models.projects.projects_checklists import ProjectChecklistModel


@pytest.fixture
def sync_get_checklist_by_id(session):
    def inner(checklist_id: int):
        select_stmt = select(ChecklistModel).where(ChecklistModel.id == checklist_id)
        obj = session.execute(statement=select_stmt).scalar()
        return obj

    return inner


@pytest.fixture
def sync_get_project_checklist(session):
    def inner(project_id: int, checklist_id: int):
        stmt = select(ProjectChecklistModel).where(
            ProjectChecklistModel.project_id == project_id,
            ProjectChecklistModel.checklist_id == checklist_id,
        )
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
