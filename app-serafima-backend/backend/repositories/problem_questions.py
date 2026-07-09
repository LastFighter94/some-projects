from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import ProblemQuestionNotFoundError
from models import ProblemQuestionsModel
from schemas.problem_questions import ProblemQuestionsForm


@dataclass
class ProblemQuestionsRepository:
    session: Session

    def create_problem_question(
        self, creation_data: ProblemQuestionsForm, created_by_id: int
    ):
        problem_question = ProblemQuestionsModel(
            problem=creation_data.problem,
            reason=creation_data.reason,
            consequence=creation_data.consequence,
            guilty=creation_data.guilty,
            measures_of_influence=creation_data.measures_of_influence,
            compensation_events=creation_data.compensation_events,
            responsible=creation_data.responsible,
            deadline=creation_data.deadline,
            comment_deadline=creation_data.comment_deadline,
            check_comment=creation_data.check_comment.value,
            investment_project_id=creation_data.investment_project_id,
            direction_id=creation_data.direction_id,
            created_by_id=created_by_id,
        )
        self.session.add(problem_question)
        self.session.flush()
        return problem_question

    def get_all_problem_questions(self):
        stmt = select(ProblemQuestionsModel).order_by(ProblemQuestionsModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def delete_problem_question(self, problem_question_id: int):
        stmt = select(ProblemQuestionsModel).where(
            ProblemQuestionsModel.id == problem_question_id
        )
        result = self.session.execute(stmt).scalars().first()
        if result:
            self.session.delete(result)
            self.session.flush()
        else:
            raise ProblemQuestionNotFoundError

    def update_problem_question(
        self,
        problem_question_id: int,
        update_data: ProblemQuestionsForm,
        updated_by_id: int,
    ) -> ProblemQuestionsModel:
        stmt = select(ProblemQuestionsModel).where(
            ProblemQuestionsModel.id == problem_question_id
        )
        obj = self.session.execute(stmt).scalars().first()
        if not obj:
            raise ProblemQuestionNotFoundError

        obj.updated_by_id = updated_by_id

        if update_data.problem:
            obj.problem = update_data.problem
        if update_data.reason:
            obj.reason = update_data.reason
        if update_data.consequence:
            obj.consequence = update_data.consequence
        if update_data.guilty:
            obj.guilty = update_data.guilty
        if update_data.measures_of_influence:
            obj.measures_of_influence = update_data.measures_of_influence
        if update_data.compensation_events:
            obj.compensation_events = update_data.compensation_events
        if update_data.responsible:
            obj.responsible = update_data.responsible
        if update_data.deadline:
            obj.deadline = update_data.deadline
        if update_data.comment_deadline:
            obj.comment_deadline = update_data.comment_deadline
        if update_data.check_comment:
            obj.check_comment = update_data.check_comment.value
        if update_data.investment_project_id:
            obj.investment_project_id = update_data.investment_project_id
        if update_data.direction_id:
            obj.direction_id = update_data.direction_id

        self.session.flush()
        return obj
