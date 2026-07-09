import pytest
from sqlalchemy import select

from models.operations import OperationModel


@pytest.fixture
def sync_get_operation_by_project_id(session):
    def inner(project_id: int) -> OperationModel:
        stmt = select(OperationModel).where(OperationModel.project_id == project_id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner


@pytest.fixture
def sync_get_operation_by_invest_project_id(session):
    def inner(invest_project_id: int) -> OperationModel:
        stmt = select(OperationModel).where(
            OperationModel.invest_project_id == invest_project_id
        )
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
