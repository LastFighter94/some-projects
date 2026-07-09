from uuid import uuid4

from factories import InvestmentProjectFactory
from factories import MessageFactory
from factories import OperationFactory
from factories import ProjectFactory
from fastapi import status

from enums.notification_status import NotificationStatus
from enums.operations import OperationTypeEnum
from schemas.messages_assignments.message import MessageResponse
from services.gonec import GonecNotification

MESSAGES_URL = "/api/v1/messages"


def test_create_project_message(
    client,
    monkeypatch,
    sync_get_operation_by_project_id,
    sync_get_message_by_id,
    get_notification_by_id,
):
    # Arrange
    invest_project = InvestmentProjectFactory()
    project = ProjectFactory(investment_project=invest_project)

    telegram_notification_id = str(uuid4())
    email_notification_id = str(uuid4())

    def mock_get_telegram_message(data_to_send, invest_project_name):
        return {
            "id": telegram_notification_id,
            "data": "telegram_message_content",
        }

    def mock_get_email_message(data_to_send, email_recipients):
        return {"id": email_notification_id, "data": "email_message_content"}

    monkeypatch.setattr(
        GonecNotification, "get_telegram_message", mock_get_telegram_message
    )
    monkeypatch.setattr(GonecNotification, "get_email_message", mock_get_email_message)

    # Act
    response = client.post(
        f"{MESSAGES_URL}/project",
        data={
            "project_code": project.project_code,
            "mvz_code": project.mvz_code,
            "recipient": ["test1@mail.ru", "test2@mail.ru"],
            "title": "Тест",
            "message": "Текст сообщения",
            "is_urgent": False,
        },
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    created_operation = sync_get_operation_by_project_id(project.id)
    assert created_operation.operation_type == OperationTypeEnum.PROJECT

    message_from_response = response.json()
    assert message_from_response["title"] == "Тест"
    assert message_from_response["message"] == "Текст сообщения"

    message_from_db = sync_get_message_by_id(message_from_response["id"])
    assert message_from_db.title == "Тест"
    assert message_from_db.message == "Текст сообщения"

    email_notification_from_db = get_notification_by_id(email_notification_id)
    assert email_notification_from_db.message_id == message_from_db.id
    assert email_notification_from_db.status == NotificationStatus.CREATED
    assert email_notification_from_db.content == {
        "id": email_notification_id,
        "data": "email_message_content",
    }

    telegram_notification_from_db = get_notification_by_id(telegram_notification_id)
    assert telegram_notification_from_db.message_id == message_from_db.id
    assert telegram_notification_from_db.status == NotificationStatus.CREATED
    assert telegram_notification_from_db.content == {
        "id": telegram_notification_id,
        "data": "telegram_message_content",
    }


def test_create_operation_message(
    client,
    monkeypatch,
    sync_get_operation_by_project_id,
    sync_get_message_by_id,
    get_notification_by_id,
):
    # Arrange
    invest_project = InvestmentProjectFactory()
    project = ProjectFactory(investment_project=invest_project)

    telegram_notification_id = str(uuid4())
    email_notification_id = str(uuid4())

    def mock_get_telegram_message(data_to_send, invest_project_name):
        return {
            "id": telegram_notification_id,
            "data": "telegram_message_content",
        }

    def mock_get_email_message(data_to_send, email_recipients):
        return {"id": email_notification_id, "data": "email_message_content"}

    monkeypatch.setattr(
        GonecNotification, "get_telegram_message", mock_get_telegram_message
    )
    monkeypatch.setattr(GonecNotification, "get_email_message", mock_get_email_message)

    # Act
    response = client.post(
        f"{MESSAGES_URL}/operation",
        data={
            "gant_operation_id": 12345,
            "project_code": project.project_code,
            "mvz_code": project.mvz_code,
            "operation_name": "test_operation_name",
            "recipient": ["test1@mail.ru", "test2@mail.ru"],
            "title": "Тест",
            "message": "Текст сообщения",
            "is_urgent": False,
        },
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    created_operation = sync_get_operation_by_project_id(project.id)
    assert created_operation.operation_type == OperationTypeEnum.OPERATION

    message_from_response = response.json()
    assert message_from_response["title"] == "Тест"
    assert message_from_response["message"] == "Текст сообщения"

    message_from_db = sync_get_message_by_id(message_from_response["id"])
    assert message_from_db.title == "Тест"
    assert message_from_db.message == "Текст сообщения"

    email_notification_from_db = get_notification_by_id(email_notification_id)
    assert email_notification_from_db.message_id == message_from_db.id
    assert email_notification_from_db.status == NotificationStatus.CREATED
    assert email_notification_from_db.content == {
        "id": email_notification_id,
        "data": "email_message_content",
    }

    telegram_notification_from_db = get_notification_by_id(telegram_notification_id)
    assert telegram_notification_from_db.message_id == message_from_db.id
    assert telegram_notification_from_db.status == NotificationStatus.CREATED
    assert telegram_notification_from_db.content == {
        "id": telegram_notification_id,
        "data": "telegram_message_content",
    }


def test_create_invest_project_message(
    client,
    monkeypatch,
    sync_get_operation_by_invest_project_id,
    sync_get_message_by_id,
    get_notification_by_id,
):
    # Arrange
    invest_project = InvestmentProjectFactory()

    telegram_notification_id = str(uuid4())
    email_notification_id = str(uuid4())

    def mock_get_telegram_message(data_to_send, invest_project_name):
        return {
            "id": telegram_notification_id,
            "data": "telegram_message_content",
        }

    def mock_get_email_message(data_to_send, email_recipients):
        return {"id": email_notification_id, "data": "email_message_content"}

    monkeypatch.setattr(
        GonecNotification, "get_telegram_message", mock_get_telegram_message
    )
    monkeypatch.setattr(GonecNotification, "get_email_message", mock_get_email_message)

    # Act
    response = client.post(
        f"{MESSAGES_URL}/invest_project",
        data={
            "invest_project_id": invest_project.id,
            "recipient": ["test1@mail.ru", "test2@mail.ru"],
            "title": "Тест",
            "message": "Текст сообщения",
            "is_urgent": False,
        },
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    created_operation = sync_get_operation_by_invest_project_id(invest_project.id)
    assert created_operation.operation_type == OperationTypeEnum.INVEST_PROJECT

    message_from_response = response.json()
    assert message_from_response["title"] == "Тест"
    assert message_from_response["message"] == "Текст сообщения"

    message_from_db = sync_get_message_by_id(message_from_response["id"])
    assert message_from_db.title == "Тест"
    assert message_from_db.message == "Текст сообщения"

    email_notification_from_db = get_notification_by_id(email_notification_id)
    assert email_notification_from_db.message_id == message_from_db.id
    assert email_notification_from_db.status == NotificationStatus.CREATED
    assert email_notification_from_db.content == {
        "id": email_notification_id,
        "data": "email_message_content",
    }

    telegram_notification_from_db = get_notification_by_id(telegram_notification_id)
    assert telegram_notification_from_db.message_id == message_from_db.id
    assert telegram_notification_from_db.status == NotificationStatus.CREATED
    assert telegram_notification_from_db.content == {
        "id": telegram_notification_id,
        "data": "telegram_message_content",
    }


def test_get_all_messages(client):
    # Arrange
    project = ProjectFactory()
    operation = OperationFactory(project=project)
    first_expected = MessageFactory(
        is_archived=False, is_deleted=False, operation=operation
    )
    second_expected = MessageFactory(
        is_archived=False, is_deleted=False, operation=operation
    )
    MessageFactory(is_archived=True, is_deleted=False, operation=operation)
    MessageFactory(is_archived=False, is_deleted=True, operation=operation)

    # Act
    response = client.get(f"{MESSAGES_URL}?project_id={project.id}")

    # Assert
    assert response.status_code == status.HTTP_200_OK
    messages = response.json()["messages"]
    assert len(messages) == 2
    assert {first_expected.id, second_expected.id} == {x["id"] for x in messages}


def test_get_message_by_id(client):
    messages = MessageFactory.create_batch(size=3)
    requested_message = messages[1]

    response = client.get(f"{MESSAGES_URL}/{requested_message.id}")

    assert response.status_code == status.HTTP_200_OK
    message_from_response = MessageResponse(**response.json())
    assert message_from_response.id == requested_message.id


def test_update_message(client):
    message = MessageFactory(title="test", message="test", recipient="test")

    response = client.patch(
        f"{MESSAGES_URL}/{message.id}",
        json={
            "title": "New title",
            "message": "New message",
            "recipient": ["New recipient"],
        },
    )
    assert response.status_code == status.HTTP_200_OK
    message_from_response = MessageResponse(**response.json())
    assert message_from_response.title == "New title"
    assert message_from_response.message == "New message"
    assert message_from_response.recipient == ["New recipient"]
