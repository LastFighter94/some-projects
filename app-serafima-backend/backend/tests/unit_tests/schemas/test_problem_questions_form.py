import pytest

from enums.check_comment_status import CheckCommentStatus
from schemas.problem_questions import ProblemQuestionsForm


def test_only_deadline_valid():
    form = ProblemQuestionsForm(
        check_comment=CheckCommentStatus.ONLY_DEADLINE,
        deadline="2025-01-27",
        comment_deadline="-",
    )
    assert form.check_comment == CheckCommentStatus.ONLY_DEADLINE
    assert form.deadline == "2025-01-27"
    assert form.comment_deadline == "-"


def test_only_deadline_invalid_date():
    with pytest.raises(
        ValueError,
        match="Поле 'deadline' должно содержать корректную дату когда check_comment имеет значение 1",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.ONLY_DEADLINE,
            deadline="неправильная_дата",
            comment_deadline="-",
        )


def test_only_deadline_invalid_comment_deadline():
    with pytest.raises(
        ValueError,
        match="Поле 'comment_deadline' не должно быть заполнено когда check_comment имеет значение 1",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.ONLY_DEADLINE,
            deadline="2025-01-27",
            comment_deadline="Текст",
        )


def test_only_comment_valid():
    form = ProblemQuestionsForm(
        check_comment=CheckCommentStatus.ONLY_COMMENT,
        deadline="Не выбран",
        comment_deadline="Текст комментария",
    )
    assert form.check_comment == CheckCommentStatus.ONLY_COMMENT
    assert form.deadline == "Не выбран"
    assert form.comment_deadline == "Текст комментария"


def test_only_comment_invalid_deadline():
    with pytest.raises(
        ValueError,
        match="Поле 'deadline' должно содержать значение 'Не выбран' когда check_comment имеет значение 2",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.ONLY_COMMENT,
            deadline="2025-01-27",
            comment_deadline="Текст комментария",
        )


def test_only_comment_missing_comment_deadline():
    with pytest.raises(
        ValueError,
        match="Поле 'comment_deadline' должно быть заполнено когда check_comment имеет значение 2",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.ONLY_COMMENT,
            deadline="Не выбран",
            comment_deadline="-",
        )


def test_deadline_and_comment_valid():
    form = ProblemQuestionsForm(
        check_comment=CheckCommentStatus.DEADLINE_AND_COMMENT,
        deadline="2025-01-27",
        comment_deadline="Текст комментария",
    )
    assert form.check_comment == CheckCommentStatus.DEADLINE_AND_COMMENT
    assert form.deadline == "2025-01-27"
    assert form.comment_deadline == "Текст комментария"


def test_deadline_and_comment_invalid_deadline():
    with pytest.raises(
        ValueError,
        match="Поле 'deadline' должно содержать корректную дату когда check_comment имеет значение 3",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.DEADLINE_AND_COMMENT,
            deadline="неправильная_дата",
            comment_deadline="Текст комментария",
        )


def test_deadline_and_comment_missing_comment_deadline():
    with pytest.raises(
        ValueError,
        match="Поле 'comment_deadline' должно быть заполнено когда check_comment имеет значение 3",
    ):
        ProblemQuestionsForm(
            check_comment=CheckCommentStatus.DEADLINE_AND_COMMENT,
            deadline="2025-01-27",
            comment_deadline="-",
        )
