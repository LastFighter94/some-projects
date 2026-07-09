import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.storage import StorageModel


@pytest.fixture
def get_storage_by_name(session: Session):
    def inner(name: str) -> StorageModel | None:
        stmt = select(StorageModel).where(StorageModel.name == name)

        obj = session.scalars(stmt).one_or_none()
        return obj

    return inner
