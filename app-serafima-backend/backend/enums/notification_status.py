from enum import auto
from enum import StrEnum


class NotificationStatus(StrEnum):
    CREATED = auto()
    PROCESSED = auto()
    SENT = auto()
    SENT_ERROR = auto()
    TRANSPORT_ERROR = auto()
    SUCCESS = auto()
    SERVICE_ERROR = auto()
