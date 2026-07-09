from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteProblemQuestionUseCase:
    uow_manager: SyncUnitOfWorkManager
    problem_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.problem_questions.delete_problem_question(self.problem_id)
