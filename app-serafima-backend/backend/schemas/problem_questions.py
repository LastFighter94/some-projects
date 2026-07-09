from datetime import datetime
from typing import Self

from pydantic import field_validator
from pydantic import model_validator

from enums.check_comment_status import CheckCommentStatus
from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProjectShortResponse
from schemas.temp.direction import DirectionResponse


class ProblemQuestionsForm(ConfBaseModel):
    problem: str | None = None
    reason: str | None = None
    consequence: str | None = None
    guilty: str | None = None
    measures_of_influence: str | None = None
    compensation_events: str | None = None
    responsible: str | None = None
    deadline: str | None = None
    comment_deadline: str | None = None
    check_comment: CheckCommentStatus = CheckCommentStatus.DEADLINE_AND_COMMENT
    investment_project_id: int | None = None
    direction_id: int | None = None

    @model_validator(mode="after")
    def validate_by_check_comment(self) -> Self:
        match self.check_comment:
            case CheckCommentStatus.ONLY_DEADLINE:
                self._validate_only_deadline()

            case CheckCommentStatus.ONLY_COMMENT:
                self._validate_only_comment()

            case CheckCommentStatus.DEADLINE_AND_COMMENT:
                self._validate_deadline_and_comment()

        return self

    def _validate_only_deadline(self):
        if not self._is_valid_date(self.deadline):
            raise ValueError(
                "Поле 'deadline' должно содержать корректную дату когда check_comment имеет значение 1"
            )

        if self.comment_deadline not in (None, "-", ""):
            raise ValueError(
                "Поле 'comment_deadline' не должно быть заполнено когда check_comment имеет значение 1"
            )
        self.comment_deadline = "-"

    def _validate_only_comment(self):
        if self.deadline not in (None, "Не выбран", ""):
            raise ValueError(
                "Поле 'deadline' должно содержать значение 'Не выбран' когда check_comment имеет значение 2"
            )
        self.deadline = "Не выбран"

        if self.comment_deadline in (None, "-", ""):
            raise ValueError(
                "Поле 'comment_deadline' должно быть заполнено когда check_comment имеет значение 2"
            )

    def _validate_deadline_and_comment(self):
        if not self._is_valid_date(self.deadline):
            raise ValueError(
                "Поле 'deadline' должно содержать корректную дату когда check_comment имеет значение 3"
            )
        if self.comment_deadline in (None, "-", ""):
            raise ValueError(
                "Поле 'comment_deadline' должно быть заполнено когда check_comment имеет значение 3"
            )

    @staticmethod
    def _is_valid_date(value: str | None) -> bool:
        """Проверяет, является ли строка валидной датой в формате 'YYYY-MM-DD'."""
        if not value or value == "":
            return False
        try:
            datetime.strptime(value, "%Y-%m-%d")
            return True
        except ValueError:
            return False


class ProblemQuestionsResponse(ConfBaseModel):
    id: int
    problem: str | None
    reason: str | None
    consequence: str | None
    guilty: str | None
    measures_of_influence: str | None
    compensation_events: str | None
    responsible: str | None
    deadline: str | None
    comment_deadline: str | None
    check_comment: CheckCommentStatus | None
    investment_project: InvestmentProjectShortResponse | None
    direction: DirectionResponse | None

    @field_validator("deadline", mode="before")
    def format_deadline(cls, value):
        if value in ["Не выбран", None]:
            return value
        try:
            formatted_date = datetime.strptime(value, "%Y-%m-%d").strftime("%d.%m.%Y")
            return formatted_date
        except ValueError:
            return value


class ProblemQuestionsListResponse(ConfBaseModel):
    data: list[ProblemQuestionsResponse]
