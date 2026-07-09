import pytest
from sqlalchemy import select

from models.messages_assignments.messages import MessageModel


@pytest.fixture
def sync_get_message_by_id(session):
    def inner(id: int) -> MessageModel:
        stmt = select(MessageModel).where(MessageModel.id == id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner


@pytest.fixture
def get_all_messages(session):
    def inner() -> MessageModel:
        stmt = select(MessageModel)
        objs = session.execute(stmt).all()
        return objs

    return inner
