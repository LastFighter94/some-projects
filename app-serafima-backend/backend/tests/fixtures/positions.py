from typing import Callable
import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.users_access.positions import PositionModel


@pytest.fixture
def get_position_by_id(session: Session) -> Callable:
    def inner(position_id: int) -> PositionModel | None:
        stmt = select(PositionModel).where(PositionModel.id == position_id)

        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
