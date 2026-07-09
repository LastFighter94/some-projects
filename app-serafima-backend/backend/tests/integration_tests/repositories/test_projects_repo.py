import pytest
from factories import CheckpointFactory
from factories import InvestmentProjectFactory
from factories import ProjectFactory

from enums.project_gate import ProjectGate
from enums.project_type import ProjectType
from repositories.projects import CreateProjectDTO
from repositories.projects import SyncProjectsRepository


pytestmark = pytest.mark.truncate


def test_create_new_projects(session, get_projects_from_db):
    # Arrange
    repo = SyncProjectsRepository(session)
    invest_project = InvestmentProjectFactory()

    data_to_create = [
        CreateProjectDTO(
            investment_project_id=invest_project.id,
            name="Проект1",
            project_code="11.11.11.1",
            mvz_code="МВЗ12345",
            type=ProjectType.WELL_PAD,
        ),
        CreateProjectDTO(
            investment_project_id=invest_project.id,
            name="Проект2",
            project_code="22.22.22.2",
            mvz_code="МВЗ54321",
            type=ProjectType.OIL_GAS_PIPELINE,
        ),
    ]

    # Act
    repo.bulk_upsert(data_to_create)

    # Assert
    projects = sorted(get_projects_from_db(), key=lambda x: x.project_code)
    expected_data = sorted(data_to_create, key=lambda x: x.project_code)

    for project, expected in zip(projects, expected_data):
        assert project.investment_project_id == invest_project.id
        assert project.name == expected.name
        assert project.project_code == expected.project_code
        assert project.mvz_code == expected.mvz_code
        assert project.type == expected.type
        assert project.gate == ProjectGate.ONE


def test_update_new_projects(session, get_projects_from_db):
    # Arrange
    existing_project = ProjectFactory()

    repo = SyncProjectsRepository(session)

    data_to_update = [
        CreateProjectDTO(
            investment_project_id=existing_project.investment_project.id,
            name="Новое название проекта",
            project_code=existing_project.project_code,
            mvz_code=existing_project.mvz_code,
            type=existing_project.type,
        ),
    ]

    # Act
    repo.bulk_upsert(data_to_update)
    session.refresh(existing_project)

    # Assert
    (project,) = get_projects_from_db()
    (expected,) = data_to_update

    assert project.investment_project_id == existing_project.investment_project.id
    assert project.name == expected.name
    assert project.project_code == expected.project_code
    assert project.mvz_code == expected.mvz_code
    assert project.type == expected.type
    assert project.gate == existing_project.gate


def test_get_projects_with_checkpoints_hat_has_no_checkpoints(session):
    # Arrange
    repository = SyncProjectsRepository(session)
    project = ProjectFactory()

    # Act
    project_model = repository.get_by_id(project.id, with_checkpoints=True)

    # Assert
    assert project.id == project_model.id
    assert len(project_model.checkpoints) == 0


def test_get_projects_with_checkpoints(session):
    # Arrange
    checkpoints = CheckpointFactory.create_batch(size=3)
    project = ProjectFactory(checkpoints=checkpoints)
    repository = SyncProjectsRepository(session)

    # Act
    project_model = repository.get_by_id(project.id, with_checkpoints=True)

    # Assert
    assert project.id == project_model.id
    assert len(project_model.checkpoints) == 3
