from enum import auto
from enum import StrEnum


class ChecklistState(StrEnum):
    DRAFT = auto()
    ACTIVE = auto()
    ARCHIVE = auto()
