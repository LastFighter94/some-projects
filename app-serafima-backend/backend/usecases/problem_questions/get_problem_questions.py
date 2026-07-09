from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.problem_questions import ProblemQuestionsListResponse
from schemas.problem_questions import ProblemQuestionsResponse


@dataclass
class GetProblemQuestionsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ProblemQuestionsListResponse:
        with self.uow_manager as uow:
            problem_questions = uow.problem_questions.get_all_problem_questions()
            result = [
                ProblemQuestionsResponse.model_validate(x) for x in problem_questions
            ]
            return ProblemQuestionsListResponse(data=result)
