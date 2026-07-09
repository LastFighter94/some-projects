import pytest
from sqlalchemy import select

from models.users_access.roles import RoleModel


@pytest.fixture
def get_role_by_id(session):
    def inner(id: int) -> RoleModel:
        stmt = select(RoleModel).where(RoleModel.id == id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
