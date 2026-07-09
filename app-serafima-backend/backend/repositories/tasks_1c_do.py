from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models import Tasks1CDoModel
from schemas.tasks_1c_do import Tasks1cDoDTO


@dataclass
class Tasks1CDoRepository:
    session: Session

    def bulk_create_tasks_1c_do(self, tasks_1c_do_list: list[Tasks1cDoDTO]):
        stmt = insert(Tasks1CDoModel).values([x.model_dump() for x in tasks_1c_do_list])
        stmt = stmt.on_conflict_do_update(
            index_elements=["link"],
            set_=dict(
                {
                    Tasks1CDoModel.author: stmt.excluded.author,
                    Tasks1CDoModel.executor: stmt.excluded.executor,
                    Tasks1CDoModel.delegated_by: stmt.excluded.delegated_by,
                    Tasks1CDoModel.task_title: stmt.excluded.task_title,
                    Tasks1CDoModel.task_description: stmt.excluded.task_description,
                    Tasks1CDoModel.deadline: stmt.excluded.deadline,
                    Tasks1CDoModel.report: stmt.excluded.report,
                    Tasks1CDoModel.state: stmt.excluded.state,
                    Tasks1CDoModel.main_task_link: stmt.excluded.main_task_link,
                    Tasks1CDoModel.document_type: stmt.excluded.document_type,
                    Tasks1CDoModel.document_kind: stmt.excluded.document_kind,
                    Tasks1CDoModel.organization: stmt.excluded.organization,
                    Tasks1CDoModel.project_code: stmt.excluded.project_code,
                    Tasks1CDoModel.is_deleted: stmt.excluded.is_deleted,
                    Tasks1CDoModel.completion_date: stmt.excluded.completion_date,
                    Tasks1CDoModel.investment_project_id: stmt.excluded.investment_project_id,
                }
            ),
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_tasks_1c_do(self, investment_project_id: int | None = None):
        stmt = select(Tasks1CDoModel).where(
            Tasks1CDoModel.investment_project_id == investment_project_id
        )
        result = self.session.execute(stmt).scalars().all()
        return result
