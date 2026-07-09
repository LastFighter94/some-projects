from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models import AssignmentModel
from models import MilestoneNewsModel
from schemas.news.milestone_news import MilestoneNewsDTO


@dataclass
class SyncMilestoneNewsRepository:
    session: Session

    def bulk_create_milestone_news(self, milestone_news_list: list[MilestoneNewsDTO]):
        stmt = insert(MilestoneNewsModel).values(
            [x.model_dump() for x in milestone_news_list]
        )
        stmt = stmt.on_conflict_do_update(
            index_elements=["primavera_pk"],
            set_=dict({MilestoneNewsModel.created_at: stmt.excluded.created_at}),
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_all_milestone_news(self, invest_project_id: int):
        stmt = (
            select(MilestoneNewsModel)
            .where(MilestoneNewsModel.invest_project_id == invest_project_id)
            .order_by(MilestoneNewsModel.created_at.desc())
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def create_milestone_news(
        self,
        name: str,
        reason: str,
        priority: str,
        responsibility: str,
        invest_project_id: int,
        message_id: int | None,
    ):
        stmt = insert(MilestoneNewsModel).values(
            name=name,
            reason=reason,
            priority=priority,
            responsibility=responsibility,
            invest_project_id=invest_project_id,
            created_at=datetime.now(),
            message_id=message_id,
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_assignments_count_by_message_milestone_news(self, message_id: int):
        stmt = select(func.count(AssignmentModel.id)).where(
            AssignmentModel.message_id == message_id
        )
        result = self.session.execute(stmt).scalars().first()
        return result
