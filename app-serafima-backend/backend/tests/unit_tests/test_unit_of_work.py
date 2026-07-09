from unittest.mock import MagicMock

import pytest
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager


@pytest.fixture
def mock_session():
    return MagicMock(spec=Session)


def test_uow_commit(mock_session):
    # Arrange
    unit_of_work = SyncUnitOfWork(mock_session)

    # Act
    unit_of_work.commit()

    # Assert
    mock_session.commit.assert_called_once()


def test_uow_rollback(mock_session):
    # Arrange
    unit_of_work = SyncUnitOfWork(mock_session)

    # Act
    unit_of_work.rollback()

    # Assert
    mock_session.rollback.assert_called_once()


def test_uow_manager_commit_on_success(mock_session):
    # Arrange
    uow_manager = SyncUnitOfWorkManager(SyncUnitOfWork(mock_session))

    # Act
    with uow_manager:
        pass

    # Assert
    mock_session.commit.assert_called_once()
    mock_session.rollback.assert_not_called()


def test_uow_manager_rollback_on_exception(mock_session):
    # Arrange
    uow_manager = SyncUnitOfWorkManager(SyncUnitOfWork(mock_session))

    # Act
    with pytest.raises(Exception):
        with uow_manager:
            raise Exception("Test exception")

    # Assert
    mock_session.rollback.assert_called_once()
    mock_session.commit.assert_not_called()
