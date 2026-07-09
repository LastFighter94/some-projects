from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.problem_questions import ProblemQuestionsForm
from schemas.problem_questions import ProblemQuestionsResponse
from services.auth_tokens import AuthUser


@dataclass
class CreateProblemQuestionUseCase:
    uow_manager: SyncUnitOfWorkManager
    creation_data: ProblemQuestionsForm
    auth_user: AuthUser

    def __call__(self):
        with self.uow_manager as uow:
            invest_project = uow.invest_projects.get_by_id(
                self.creation_data.investment_project_id
            )
            if invest_project is None:
                raise InvestProjectNotFound(
                    "Инвестиционный проект не найден в базе данных"
                )

            user = uow.users.get_by_work_email(self.auth_user.work_email)
            uow.directions.get_by_id(self.creation_data.direction_id)

            problem_question = uow.problem_questions.create_problem_question(
                creation_data=self.creation_data,
                created_by_id=user.id,
            )
            result = ProblemQuestionsResponse.model_validate(problem_question)
            return result
