import pytest
from sqlalchemy import select

from models.projects.projects import ProjectModel


@pytest.fixture
def get_project_by_id(session):
    def inner(id: int) -> ProjectModel:
        stmt = select(ProjectModel).where(ProjectModel.id == id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner


@pytest.fixture
def get_projects_from_db(session):
    def inner():
        return session.execute(select(ProjectModel)).scalars()

    return inner
