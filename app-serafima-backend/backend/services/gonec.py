import uuid

from settings import config


GONEC_SENDER_ID = 2
GONEC_TEMPLATE_ID = 7


class FailedToSendMessage(Exception):
    pass


class GonecNotification:
    @classmethod
    def get_email_message(
        cls,
        data_to_send: dict,
        email_recipients: list[str] | str,
    ):
        if not email_recipients:
            raise FailedToSendMessage(
                "Не удалось отправить email, отсутствуют адреса получателей"
            )

        if isinstance(email_recipients, str):
            recipients = [{"transport_type": "email", "to": email_recipients}]
        else:
            recipients = [
                {"transport_type": "email", "to": email} for email in email_recipients
            ]
        content = cls._get_content(data_to_send, recipients)
        return content

    @classmethod
    def get_telegram_message(cls, data_to_send: dict, invest_project_name: str):
        if not config.TELEGRAM or not all(
            [
                config.TELEGRAM.CHAT_ID,
                config.TELEGRAM.BOT_USERNAME,
                config.TELEGRAM.THREADS_MAP,
            ]
        ):
            raise FailedToSendMessage(
                "Не удалось отправить сообщение в Telegram: отсутствуют настройки Telegram"
            )

        chat_id = config.TELEGRAM.CHAT_ID
        bot_username = config.TELEGRAM.BOT_USERNAME
        threads_map = config.TELEGRAM.THREADS_MAP

        thread_id = threads_map.get(invest_project_name)
        if thread_id is None:
            raise FailedToSendMessage(
                f"Не удалось отправить сообщение в Telegram: проект '{invest_project_name}' не найден в THREADS_MAP"
            )

        recipients = [
            {
                "transport_type": "telegram",
                "chat_id": chat_id,
                "thread_id": thread_id,
                "bot_username": bot_username,
            }
        ]
        content = cls._get_content(data_to_send, recipients)
        return content

    @staticmethod
    def _get_content(data_to_send: dict, recipients: dict):
        uniq_message_id = uuid.uuid4()
        content = {
            "id": str(uniq_message_id),
            "sender_id": GONEC_SENDER_ID,
            "template_id": GONEC_TEMPLATE_ID,
            "recipients": recipients,
            "template_data": data_to_send,
        }
        return content
