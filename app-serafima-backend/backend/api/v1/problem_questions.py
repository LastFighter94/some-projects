from fastapi import APIRouter
from fastapi import Depends
from fastapi import Response

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.problem_questions import ProblemQuestionsForm
from schemas.problem_questions import ProblemQuestionsListResponse
from services.auth_tokens import AuthUser
from usecases.problem_questions.create_problem_question import (
    CreateProblemQuestionUseCase,
)
from usecases.problem_questions.delete_problem_question import (
    DeleteProblemQuestionUseCase,
)
from usecases.problem_questions.get_problem_questions import GetProblemQuestionsUseCase
from usecases.problem_questions.update_problem_question import (
    UpdateProblemQuestionUseCase,
)

router = APIRouter()


@router.post("")
def create_problem_question(
    uow_manager: SyncUnitOfWorkManagerDep,
    problem_form: ProblemQuestionsForm,
    auth_user: AuthUser = Depends(get_current_user),
):
    problem_question_use_case = CreateProblemQuestionUseCase(
        uow_manager=uow_manager,
        creation_data=problem_form,
        auth_user=auth_user,
    )
    problem_question = problem_question_use_case()
    return problem_question


@router.get("", response_model=ProblemQuestionsListResponse)
def get_problem_questions(uow_manager: SyncUnitOfWorkManagerDep):
    problem_questions_use_case = GetProblemQuestionsUseCase(uow_manager)
    result = problem_questions_use_case()
    return result


@router.delete("/{problem_id}")
def delete_problem_question(uow_manager: SyncUnitOfWorkManagerDep, problem_id: int):
    delete_problem_question_use_case = DeleteProblemQuestionUseCase(
        uow_manager, problem_id
    )
    delete_problem_question_use_case()
    return Response(status_code=200)


@router.put("/{problem_id}")
def update_problem_question(
    uow_manager: SyncUnitOfWorkManagerDep,
    problem_id: int,
    update_data: ProblemQuestionsForm,
    auth_user: AuthUser = Depends(get_current_user),
):
    update_problem_question_use_case = UpdateProblemQuestionUseCase(
        uow_manager=uow_manager,
        problem_id=problem_id,
        update_data=update_data,
        auth_user=auth_user,
    )
    result = update_problem_question_use_case()
    return result
