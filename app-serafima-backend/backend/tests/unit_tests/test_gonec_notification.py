import pytest

from services.gonec import FailedToSendMessage
from services.gonec import GONEC_SENDER_ID
from services.gonec import GONEC_TEMPLATE_ID
from services.gonec import GonecNotification
from settings import config
from settings import TelegramBotConfig
from utils.valid_uuid import is_valid_uuid


def test_generate_email_message():
    # Arrange
    data_to_send = {"template_data": "test"}
    email_recipients = ["test1@mail.ru", "test2@mail.ru"]

    # Act
    message = GonecNotification.get_email_message(data_to_send, email_recipients)

    # Assert
    assert message.keys() == {
        "id",
        "sender_id",
        "template_id",
        "recipients",
        "template_data",
    }
    assert is_valid_uuid(message["id"]) is True
    assert message["sender_id"] == GONEC_SENDER_ID
    assert message["template_id"] == GONEC_TEMPLATE_ID
    assert message["recipients"] == [
        {"transport_type": "email", "to": "test1@mail.ru"},
        {"transport_type": "email", "to": "test2@mail.ru"},
    ]
    assert message["template_data"] == data_to_send


def test_generate_email_message_with_no_recipients():
    # Arrange
    data_to_send = {"template_data": "test"}
    email_recipients = []

    # Act & Assert
    with pytest.raises(FailedToSendMessage, match="отсутствуют адреса получателей"):
        GonecNotification.get_email_message(data_to_send, email_recipients)


def test_generate_telegram_message(monkeypatch):
    # Arrange
    telegram_config_mock = TelegramBotConfig(
        CHAT_ID="-1001111111111",
        BOT_USERNAME="test_bot",
        THREADS_MAP={"Project A": 12345},
    )
    monkeypatch.setattr(config, "TELEGRAM", telegram_config_mock)

    data_to_send = {"template_data": "test"}
    invest_project_name = "Project A"

    # Act
    message = GonecNotification.get_telegram_message(data_to_send, invest_project_name)

    # Assert
    assert message.keys() == {
        "id",
        "sender_id",
        "template_id",
        "recipients",
        "template_data",
    }
    assert is_valid_uuid(message["id"]) is True
    assert message["sender_id"] == GONEC_SENDER_ID
    assert message["template_id"] == GONEC_TEMPLATE_ID
    assert message["recipients"] == [
        {
            "transport_type": "telegram",
            "chat_id": "-1001111111111",
            "thread_id": 12345,
            "bot_username": "test_bot",
        }
    ]
    assert message["template_data"] == data_to_send


def test_generate_telegram_message_with_missing_config(monkeypatch):
    # Arrange
    monkeypatch.setattr(config, "TELEGRAM", None)

    data_to_send = {"template_data": "test"}
    invest_project_name = "Project A"

    # Act & Assert
    with pytest.raises(FailedToSendMessage, match="отсутствуют настройки Telegram"):
        GonecNotification.get_telegram_message(data_to_send, invest_project_name)


def test_generate_telegram_message_with_missing_project(monkeypatch):
    # Arrange
    telegram_config_mock = TelegramBotConfig(
        CHAT_ID="-1001111111111",
        BOT_USERNAME="test_bot",
        THREADS_MAP={"Project A": 12345},
    )
    monkeypatch.setattr(config, "TELEGRAM", telegram_config_mock)

    data_to_send = {"template_data": "test"}
    invest_project_name = "Nonexistent Project"

    # Act & Assert
    with pytest.raises(
        FailedToSendMessage,
        match="проект 'Nonexistent Project' не найден в THREADS_MAP",
    ):
        GonecNotification.get_telegram_message(data_to_send, invest_project_name)


def test_generate_message_unique_ids():
    # Arrange
    data_to_send = {"template_data": "test"}
    email_recipients = "test1@mail.ru"

    # Act
    message1 = GonecNotification.get_email_message(data_to_send, email_recipients)
    message2 = GonecNotification.get_email_message(data_to_send, email_recipients)

    # Assert
    assert is_valid_uuid(message1["id"]) is True
    assert is_valid_uuid(message2["id"]) is True
    assert message1["id"] != message2["id"]
