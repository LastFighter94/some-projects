import pytest
from factories import MessageFactory
from factories import OperationFactory
from sqlalchemy.orm import Session

from exceptions.api import MessageNotFound
from models.messages_assignments.messages import MessageModel
from repositories.messages_assignments.messages import SyncMessagesRepository
from schemas.messages_assignments.message import MessageDTO
from schemas.messages_assignments.message import MessageUpdate


def test_bulk_create(session: Session, get_all_messages):
    # Arrange
    repository = SyncMessagesRepository(session)
    operation = OperationFactory()
    message_objs = MessageFactory.build_batch(size=2, operation_id=operation.id)
    dto_list = [MessageDTO.model_validate(x) for x in message_objs]

    # Act
    repository.bulk_create(dto_list)

    # Assert
    messages_from_db = get_all_messages()
    assert len(messages_from_db) == 2


def test_get_message_by_id(session: Session):
    # Arrange
    repository = SyncMessagesRepository(session)
    message = MessageFactory()

    # Act
    message_from_db = repository.get_message_by_id(message.id)

    # Assert
    assert isinstance(message_from_db, MessageModel)
    assert message_from_db.id == message.id
    assert message_from_db.title == message.title


def test_messages_id_validation_exists(session: Session):
    # Arrange
    message = MessageFactory()
    repository = SyncMessagesRepository(session)

    # Act & Assert
    repository.messages_id_validation(message.id)


def test_messages_id_validation_not_exists(session: Session):
    # Arrange
    repository = SyncMessagesRepository(session)
    not_existing_id = 99999

    # Act & Assert
    with pytest.raises(MessageNotFound):
        repository.messages_id_validation(not_existing_id)


def test_get_user_messages(session: Session):
    # Arrange
    repository = SyncMessagesRepository(session)
    MessageFactory(created_by="user1@mail.com", recipient=["user2@mail.com"])
    MessageFactory(created_by="user3@mail.com", recipient=["user1@mail.com"])
    MessageFactory(created_by="user3@mail.com", recipient=["user4@mail.com"])

    # Act
    result = repository.get_user_messages("user1@mail.com")

    # Assert
    assert len(result) == 2


def test_update_message(session: Session, sync_get_message_by_id):
    # Arrange
    message = MessageFactory(recipient=["user1@mail.com"], title="Old Title")
    to_update = MessageUpdate(recipient=["user1@mail.com"], title="New Title")
    repository = SyncMessagesRepository(session)

    # Act
    updated_message = repository.update(message.id, to_update)

    # Assert
    assert updated_message.title == "New Title"

    message_from_db = sync_get_message_by_id(message.id)
    assert message_from_db.title == "New Title"


def test_archive_message(session: Session, sync_get_message_by_id):
    # Arrange
    repository = SyncMessagesRepository(session)
    message = MessageFactory(is_archived=False)

    # Act
    repository.archive(message.id)

    # Assert
    archived_message = sync_get_message_by_id(message.id)
    assert archived_message.is_archived is True


def test_unarchive_message(session: Session, sync_get_message_by_id):
    # Arrange
    repository = SyncMessagesRepository(session)
    message = MessageFactory(is_archived=True)

    # Act
    repository.unarchive(message.id)

    # Assert
    archived_message = sync_get_message_by_id(message.id)
    assert archived_message.is_archived is False


def test_create_message(session: Session, sync_get_message_by_id):
    # Arrange
    repository = SyncMessagesRepository(session)
    operation = OperationFactory()

    # Act
    message = repository.create_message(
        operation_id=operation.id,
        created_by="test_user@mail.com",
        recipient="recipient_user@mail.com",
        title="Тестовое сообщение",
        message="Текст тестового сообщения",
        is_urgent=False,
    )

    # Assert
    assert message.id is not None
    assert message.title == "Тестовое сообщение"

    message_from_db = sync_get_message_by_id(message.id)
    assert message_from_db.operation_id == operation.id
    assert message_from_db.created_by == "test_user@mail.com"
    assert message_from_db.recipient == "recipient_user@mail.com"
    assert message_from_db.title == "Тестовое сообщение"
    assert message_from_db.message == "Текст тестового сообщения"
    assert message_from_db.is_urgent is False


def test_delete_message(session: Session, sync_get_message_by_id):
    # Arrange
    repository = SyncMessagesRepository(session)
    message = MessageFactory()

    # Act
    repository.delete(message.id)

    # Assert
    deleted_message = sync_get_message_by_id(message.id)
    assert deleted_message.is_deleted is True


def test_mark_as_read(session: Session, sync_get_message_by_id):
    # Arrange
    repository = SyncMessagesRepository(session)
    message = MessageFactory()

    # Act
    repository.mark_as_read(message.id)

    # Assert
    read_message = sync_get_message_by_id(message.id)
    assert read_message.is_read is True
