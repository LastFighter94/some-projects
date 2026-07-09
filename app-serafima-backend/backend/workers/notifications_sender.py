import json
import time
from datetime import datetime
from datetime import timezone
from typing import TYPE_CHECKING

import pulsar
from loguru import logger

from database import SyncSessionFactory
from enums.notification_status import NotificationStatus
from repositories.notifications import NotificationsRepository
from settings import config

if TYPE_CHECKING:
    from models.notifications import NotificationModel


PULLING_INTERVAL_SEC = 5


def set_processed_status(
    notifications_repo: NotificationsRepository, notification: "NotificationModel"
) -> None:
    notifications_repo.update(
        notification,
        {
            "status": NotificationStatus.PROCESSED,
            "processed_at": datetime.now(timezone.utc),
        },
    )


def set_transport_error_status(
    notifications_repo: NotificationsRepository,
    notification: "NotificationModel",
    exc: Exception,
) -> None:
    notifications_repo.update(
        notification,
        {
            "status": NotificationStatus.TRANSPORT_ERROR,
            "error_message": str(exc),
        },
    )


def set_sent_error_status(
    notifications_repo: NotificationsRepository,
    notification: "NotificationModel",
    exc: Exception,
) -> None:
    notifications_repo.update(
        notification,
        {
            "status": NotificationStatus.SENT_ERROR,
            "error_message": str(exc),
        },
    )


def set_sent_status(
    notifications_repo: NotificationsRepository, notification: "NotificationModel"
) -> None:
    notifications_repo.update(
        notification,
        {"status": NotificationStatus.SENT},
    )


def processing(producer: pulsar.Producer):
    with SyncSessionFactory() as session:
        notifications_repo = NotificationsRepository(session)

        to_processing = notifications_repo.get_records_for_processing()

        for notification in to_processing:
            logger.info(f"Notification to processing: id={notification.id}")
            set_processed_status(notifications_repo, notification)

            session.commit()

            try:
                pulsar_message = json.dumps(notification.content)
                producer.send(pulsar_message.encode("utf-8"))
                logger.info(f"Send message to Gonec: {pulsar_message}")
            except pulsar.Timeout as exc:
                set_transport_error_status(notifications_repo, notification, exc)
            except Exception as exc:
                set_sent_error_status(notifications_repo, notification, exc)
            else:
                set_sent_status(notifications_repo, notification)

            session.commit()


if __name__ == "__main__":
    client = client = pulsar.Client(config.PULSAR.HOST)

    try:
        producer = client.create_producer(config.PULSAR.INCOME_TOPIC)

        while True:
            logger.info("Worker is running...")
            processing(producer)
            time.sleep(PULLING_INTERVAL_SEC)
    except Exception as exc:
        logger.exception(f"notifications_sender ERROR: {exc}")
    finally:
        client.close()
