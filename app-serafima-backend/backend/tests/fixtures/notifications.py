import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.notifications import NotificationModel


@pytest.fixture
def get_notification_by_id(session: Session):
    def inner(notification_id: int) -> NotificationModel | None:
        select_stmt = select(NotificationModel).where(
            NotificationModel.id == notification_id
        )
        obj = session.execute(select_stmt).scalar_one_or_none()
        return obj

    return inner
