from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.news.milestone_news import MilestoneNewsListResponse
from schemas.news.milestone_news import MilestoneNewsResponse
from schemas.news.oper_news import OperNewsListResponse
from schemas.news.oper_news import OperNewsResponse
from schemas.news.oper_news import Tasks1cDO


@dataclass
class GetNewsUseCase:
    uow_manager: SyncUnitOfWorkManager
    invest_project_id: int
    is_oper: bool

    def __call__(self) -> OperNewsListResponse | MilestoneNewsListResponse:
        if self.is_oper:
            oper_pydantic_obj = self.get_oper_news()
            tasks_1c_do = self.get_tasks_1c_do()
            return OperNewsListResponse(
                oper_news=oper_pydantic_obj, tasks_1c_do=tasks_1c_do
            )
        else:
            milestone_pydantic_obj = self.get_milestone_news()
            return MilestoneNewsListResponse(milestone_news=milestone_pydantic_obj)

    def get_tasks_1c_do(self):
        pydantic_obj = []
        with self.uow_manager as uow:
            tasks = uow.tasks_1c_do.get_tasks_1c_do(self.invest_project_id)
            for t in tasks:
                pydantic_obj.append(
                    Tasks1cDO(
                        id=t.id,
                        investment_project_id=t.investment_project_id,
                        created_at=t.created_at,
                        title=f"{t.task_title}; {t.author}",
                        content=f"{t.task_description}; {t.executor}; {t.deadline}",
                        source_url=t.link,
                    )
                )
            return pydantic_obj

    def get_oper_news(self):
        with self.uow_manager as uow:
            news = uow.oper_news.get_all_oper_news(self.invest_project_id)

            pydantic_obj = []
            for n in news:
                if n.assignment_id is not None:
                    assignments_count = 1
                else:
                    assignments_count = 0
                if n.message_id is not None:
                    assignments_count = (
                        uow.oper_news.get_assignments_count_by_message_oper_news(
                            n.message_id
                        )
                    )
                pydantic_obj.append(
                    OperNewsResponse(
                        id=n.id,
                        source=n.source,
                        invest_project_id=n.invest_project_id,
                        is_critical=n.is_critical,
                        created_at=n.created_at,
                        title=n.title,
                        content=n.content,
                        source_url=n.source_url,
                        assignments_count=assignments_count,
                        message_id=n.message_id,
                        assignment_id=n.assignment_id,
                    )
                )
            return pydantic_obj

    def get_milestone_news(self):
        with self.uow_manager as uow:
            news = uow.milestone_news.get_all_milestone_news(self.invest_project_id)

            pydantic_obj = []
            for n in news:
                assignments_count = 0
                if n.message_id is not None:
                    assignments_count = uow.milestone_news.get_assignments_count_by_message_milestone_news(
                        n.message_id
                    )
                pydantic_obj.append(
                    MilestoneNewsResponse(
                        id=n.id,
                        operation_id=n.operation_id,
                        project_code=n.project_code,
                        created_at=n.created_at,
                        name=n.name,
                        reason=n.reason,
                        priority=n.priority,
                        responsibility=n.responsibility,
                        invest_project_id=n.invest_project_id,
                        message_id=n.message_id,
                        assignments_count=assignments_count,
                    )
                )
            return pydantic_obj
