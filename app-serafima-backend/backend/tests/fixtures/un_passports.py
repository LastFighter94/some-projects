import pytest
from sqlalchemy import select

from models.un_passport import UNPassportModel


@pytest.fixture
def sync_get_un_passport_by_id(session):
    def inner(id: int) -> UNPassportModel:
        stmt = select(UNPassportModel).where(UNPassportModel.id == id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
