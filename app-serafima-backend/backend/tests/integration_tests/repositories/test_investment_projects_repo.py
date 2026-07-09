import pytest
from factories import ClusterFactory
from factories import InvestmentProjectFactory
from factories import ProjectFactory
from sqlalchemy.orm import Session

from exceptions.api import InvestProjectNotFound
from models.projects.investment_projects import InvestmentProjectModel
from repositories.investment_projects import SyncInvestmentProjectsRepository
from schemas.projects.clusters import InvProjectClusterUpdate


pytestmark = pytest.mark.truncate


def test_bulk_insert_by_names(session: Session, get_invest_projects_from_db):
    # Arrange
    InvestmentProjectFactory(name="ИНВЕСТ ПРОЕКТ 1")
    InvestmentProjectFactory(name="Инвест проект 2")
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    repository.bulk_insert_by_names(
        ["Инвест проект 1", "Инвест проект 2", "Инвест проект 3"]
    )

    # Assert
    projects_from_bd = set(get_invest_projects_from_db())
    assert len(projects_from_bd) == 3

    names_from_db = {obj.name for obj in projects_from_bd}
    assert names_from_db == {"ИНВЕСТ ПРОЕКТ 1", "Инвест проект 2", "Инвест проект 3"}


def test_get_lower_names_on_ids(session):
    # Arrange
    investment_project_1 = InvestmentProjectFactory(name="Инвест проект 1")
    investment_project_2 = InvestmentProjectFactory(name="Инвест проект 2")
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    names_on_ids = repository.get_lower_names_on_ids()

    # Assert
    assert names_on_ids == {
        investment_project_1.name.lower(): investment_project_1.id,
        investment_project_2.name.lower(): investment_project_2.id,
    }


def test_get_by_id_found(session: Session):
    # Arrange
    investment_project = InvestmentProjectFactory()
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    investment_project_from_db = repository.get_by_id(investment_project.id)

    # Arrange
    assert investment_project_from_db is not None
    assert isinstance(investment_project_from_db, InvestmentProjectModel)
    assert investment_project_from_db.id == investment_project.id


def test_get_by_id_not_found(session: Session):
    # Arrange
    not_existing_id = 9999
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    result = repository.get_by_id(not_existing_id)

    # Assert
    assert result is None


def test_get_by_id_not_found_with_exception(session: Session):
    # Arrange
    not_existing_id = 9999
    repository = SyncInvestmentProjectsRepository(session)

    # Act & Assert
    with pytest.raises(InvestProjectNotFound):
        repository.get_by_id(not_existing_id, raise_exc=True)


def test_get_by_name_found(session: Session):
    # Arrange
    InvestmentProjectFactory(name="Test Project")
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    investment_project_from_db = repository.get_by_name("Test Project")

    # Assert
    assert investment_project_from_db is not None
    assert investment_project_from_db.name == "Test Project"


def test_get_by_name_not_found(session: Session):
    # Arrange
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    investment_project_from_db = repository.get_by_name(
        "Non-existent Project", raise_exc=False
    )

    # Assert
    assert investment_project_from_db is None


def test_get_by_name_not_found_with_exception(session: Session):
    # Arrange
    repository = SyncInvestmentProjectsRepository(session)

    # Act & Assert
    with pytest.raises(InvestProjectNotFound):
        repository.get_by_name("Non-existent Project")


def test_get_by_name_partial_match(session: Session):
    # Arrange
    InvestmentProjectFactory(name="Инвест проект")
    repository = SyncInvestmentProjectsRepository(session)

    # Act
    investment_project_from_db = repository.get_by_name("Инвест", partial=True)

    # Assert
    assert investment_project_from_db is not None
    assert "Инвест проект" in investment_project_from_db.name


def test_get_ids_by_names(session: Session):
    # Arrange
    investment_project_1 = InvestmentProjectFactory(name="Инвест проект 1")
    investment_project_2 = InvestmentProjectFactory(name="Инвест проект 2")
    InvestmentProjectFactory(name="Инвест проект 3")

    repository = SyncInvestmentProjectsRepository(session)

    # Act
    result = repository.get_ids_by_names(["Инвест проект 1", "Инвест проект 2"])

    # Assert
    assert len(result) == 2
    assert (investment_project_1.id, investment_project_1.name) in result
    assert (investment_project_2.id, investment_project_2.name) in result


def test_get_all(session: Session):
    # Arrange
    InvestmentProjectFactory()
    InvestmentProjectFactory()

    repository = SyncInvestmentProjectsRepository(session)

    # Act
    result = repository.get_all()

    # Assert
    assert len(result) == 2
    assert isinstance(result[0], InvestmentProjectModel)


def test_get_all_with_project_count(session: Session):
    # Arrange
    investment_project = InvestmentProjectFactory()
    ProjectFactory(investment_project=investment_project)
    ProjectFactory(investment_project=investment_project)

    repository = SyncInvestmentProjectsRepository(session)

    # Act
    result = repository.get_all_with_project_count()

    # Assert
    assert len(result) == 1
    assert result[0].projects_count == 2


def test_update_inv_project_cluster_link(session: Session, get_investment_project):
    # Arrange
    investment_project = InvestmentProjectFactory()
    cluster = ClusterFactory()
    repository = SyncInvestmentProjectsRepository(session)
    update_data = InvProjectClusterUpdate(
        invest_project_id=investment_project.id, cluster_id=cluster.id
    )

    # Act
    repository.update_inv_project_cluster_link(update_data)

    # Assert
    updated_project = get_investment_project(investment_project.id)
    assert updated_project.cluster_id == cluster.id
