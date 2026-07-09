from enum import IntEnum


class CheckCommentStatus(IntEnum):
    ONLY_DEADLINE = 1  # Заполнено только поле "deadline"
    ONLY_COMMENT = 2  # Заполнено только поле "deadline_comment"
    DEADLINE_AND_COMMENT = 3  # Заполнены оба поля: "deadline" и "check_comment"
