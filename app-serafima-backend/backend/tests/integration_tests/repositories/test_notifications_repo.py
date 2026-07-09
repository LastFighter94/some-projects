import uuid

import pytest
from factories import AssignmentFactory
from factories import MessageFactory
from factories import NotificationFactory
from sqlalchemy.orm import Session

from enums.notification_status import NotificationStatus
from models.notifications import NotificationModel
from repositories.notifications import NotificationsRepository


def test_create_notification_for_message(session: Session, get_notification_by_id):
    # Arrange
    message = MessageFactory()
    session.flush()

    repository = NotificationsRepository(session)
    notification_id = uuid.uuid4()
    content = {"message": "Test notification"}

    # Act
    notification = repository.create(
        id=notification_id, content=content, message_id=message.id
    )

    # Assert
    notification_from_db = get_notification_by_id(notification.id)

    assert notification_from_db is not None
    assert notification_from_db.id == notification_id
    assert notification_from_db.content == content
    assert notification_from_db.status == NotificationStatus.CREATED
    assert notification_from_db.message_id == message.id


def test_create_notification_for_assignment(session: Session, get_notification_by_id):
    # Arrange
    assignment = AssignmentFactory()
    session.flush()

    repository = NotificationsRepository(session)
    notification_id = uuid.uuid4()
    content = {"message": "Test notification"}

    # Act
    notification = repository.create(
        id=notification_id, content=content, assignment_id=assignment.id
    )

    # Assert
    notification_from_db = get_notification_by_id(notification.id)

    assert notification_from_db is not None
    assert notification_from_db.id == notification_id
    assert notification_from_db.content == content
    assert notification_from_db.status == NotificationStatus.CREATED
    assert notification_from_db.assignment_id == assignment.id


def test_update_notification(session: Session, get_notification_by_id):
    # Arrange
    notification = NotificationFactory(status=NotificationStatus.CREATED)
    repository = NotificationsRepository(session)

    # Act
    update_data = {"status": NotificationStatus.SUCCESS}
    updated_notification = repository.update(notification, update_data)

    # Assert
    assert updated_notification.status == NotificationStatus.SUCCESS

    notification_from_db = get_notification_by_id(notification.id)
    assert notification_from_db.status == NotificationStatus.SUCCESS


def test_get_records_for_processing(session: Session):
    # Arrange
    NotificationFactory(status=NotificationStatus.CREATED)
    NotificationFactory(status=NotificationStatus.PROCESSED)
    NotificationFactory(status=NotificationStatus.SENT)
    NotificationFactory(status=NotificationStatus.SENT_ERROR)
    NotificationFactory(status=NotificationStatus.TRANSPORT_ERROR)
    NotificationFactory(status=NotificationStatus.SERVICE_ERROR)
    NotificationFactory(status=NotificationStatus.SUCCESS)
    session.flush()

    repository = NotificationsRepository(session)

    # Act
    records = repository.get_records_for_processing()

    # Assert
    assert len(records) == 2
    assert isinstance(records[0], NotificationModel)

    records_statuses = {r.status for r in records}
    assert records_statuses == {
        NotificationStatus.CREATED.upper(),
        NotificationStatus.TRANSPORT_ERROR.upper(),
    }


def test_get_by_id(session: Session):
    # Arrange
    notification = NotificationFactory()

    repository = NotificationsRepository(session)

    # Act
    notification_from_db = repository.get_by_id(notification.id)

    # Assert
    assert isinstance(notification_from_db, NotificationModel)
    assert str(notification_from_db.id) == str(notification.id)


def test_get_by_id_not_found(session: Session):
    # Arrange
    repository = NotificationsRepository(session)

    # Act
    notification = repository.get_by_id(uuid.uuid4())

    # Assert
    assert notification is None


def test_update_with_invalid_field_should_raise_error(session: Session):
    # Arrange
    notification = NotificationFactory(status=NotificationStatus.CREATED)
    repository = NotificationsRepository(session)

    update_data = {"non_existent_field": "some_value"}

    # Act & Assert
    with pytest.raises(
        AttributeError,
        match="Field 'non_existent_field' does not exist in NotificationModel",
    ):
        repository.update(notification, update_data)
