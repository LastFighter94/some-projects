import json
import os

import pulsar
from loguru import logger

from database import SyncSessionFactory
from enums.notification_status import NotificationStatus
from repositories.notifications import NotificationsRepository
from settings import config
from utils.valid_uuid import is_valid_uuid


def notification_sending_result_handler(msg: pulsar.Message):
    msg_data = json.loads(msg.data().decode("utf-8"))

    with SyncSessionFactory() as session:
        notifications_repo = NotificationsRepository(session)

        notification_id = msg_data["id"]

        if not is_valid_uuid(notification_id):
            logger.info("Notification not found: id={}".format(msg_data["id"]))
            return None

        notification = notifications_repo.get_by_id(msg_data["id"])
        if notification is None:
            logger.info("Notification not found: id={}".format(msg_data["id"]))
            return None

        if msg_data["error_code"] == 0:
            notifications_repo.update(
                notification,
                {"status": NotificationStatus.SUCCESS},
            )
        else:
            notifications_repo.update(
                notification,
                {
                    "status": NotificationStatus.SERVICE_ERROR,
                    "error_message": msg_data["error_message"],
                    "error_code": msg_data["error_code"],
                },
            )
        session.commit()


handlers = {
    config.PULSAR.OUTCOME_TOPIC: notification_sending_result_handler,
}


def main():
    try:
        client = pulsar.Client(config.PULSAR.HOST)

        # Временное решение пока не будет добавлена переменная окружения с названием
        # окружения, название переменной POSTGRES_DB подходит, так как отличается
        # в зависимости от окружения: serafima_dev, serafima_preprod, serafima_prod
        environment_name = os.getenv("POSTGRES_DB")
        subscription_name = f"{environment_name}-subscription"

        consumer: pulsar.Consumer = client.subscribe(
            config.PULSAR.OUTCOME_TOPIC, subscription_name=subscription_name
        )
        logger.info(
            f"event_processor: create consumer (subscription_name='{subscription_name}')"
        )
    except Exception as exc:
        logger.exception(f"event_processor ERROR: {exc}")
        return None

    try:
        while True:
            try:
                msg = consumer.receive(timeout_millis=30 * 1000)
            except pulsar.Timeout:
                logger.info("Worker is running, waiting for messages...")
                continue

            logger.info(
                f"### Receive message from pulsar: id=({msg.message_id()}), data=({msg.data()})"
            )

            msg_topic_name = msg.topic_name()
            handler = handlers.get(msg_topic_name)

            if handler is None:
                logger.error(f"No handler found for topic: {msg_topic_name}")
                continue

            handler(msg)

            consumer.acknowledge(msg)
            logger.info(f"Message acknowledged: {msg.message_id()}")
    except Exception as exc:
        logger.exception(f"event_processor ERROR: {exc}")
        consumer.negative_acknowledge(msg)
    finally:
        client.close()


if __name__ == "__main__":
    main()
