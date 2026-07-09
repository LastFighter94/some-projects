from enum import auto
from enum import StrEnum


class NewsStatusEnum(StrEnum):
    PUBLISHED = auto()
    WAITING_FOR_MODERATION = auto()
    DELETED = auto()


class OperNewsSourceEnum(StrEnum):
    SERAFIMA = auto()
    PRIMAVERA = auto()


class NewsSourceTypeEnum(StrEnum):
    MILESTONE = "milestone"
    OPER = "oper"
