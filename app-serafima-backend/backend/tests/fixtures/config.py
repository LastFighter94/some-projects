import pytest

from settings import config
from settings import TelegramBotConfig


@pytest.fixture
def telegram_config(monkeypatch):
    new_telegram_config = TelegramBotConfig(
        CHAT_ID="-1001111111111",
        BOT_USERNAME="test_notifications_bot",
        THREADS_MAP={"Развитие Мирнинского УН": 2, "Развитие Большетирского НМ": 5},
    )
    monkeypatch.setattr(config, "TELEGRAM", new_telegram_config)
    return new_telegram_config
