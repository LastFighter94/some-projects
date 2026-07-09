from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.problem_questions import ProblemQuestionsForm
from schemas.problem_questions import ProblemQuestionsResponse
from services.auth_tokens import AuthUser


@dataclass
class UpdateProblemQuestionUseCase:
    uow_manager: SyncUnitOfWorkManager
    problem_id: int
    update_data: ProblemQuestionsForm
    auth_user: AuthUser

    def __call__(self):
        with self.uow_manager as uow:
            if self.update_data.investment_project_id:
                invest_project = uow.invest_projects.get_by_id(
                    self.update_data.investment_project_id
                )
                if invest_project is None:
                    raise InvestProjectNotFound(
                        "Инвестиционный проект не найден в базе данных"
                    )

            if self.update_data.direction_id:
                uow.directions.get_by_id(self.update_data.direction_id)

            user = uow.users.get_by_work_email(self.auth_user.work_email)

            problem_question = uow.problem_questions.update_problem_question(
                problem_question_id=self.problem_id,
                update_data=self.update_data,
                updated_by_id=user.id,
            )
            result = ProblemQuestionsResponse.model_validate(problem_question)
            return result
