from dataclasses import dataclass

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models import AssignmentModel
from models import OperNewsModel
from schemas.news.oper_news import OperNewsDTO


@dataclass
class SyncOperNewsRepository:
    session: Session

    def create_oper_news(
        self,
        source: str,
        is_critical: bool,
        created_at: str,
        title: str,
        content: str,
        source_url: str,
        invest_project_id: int,
        message_id: int | None = None,
        assignment_id: int | None = None,
    ):
        query = OperNewsModel(
            source=source,
            is_critical=is_critical,
            created_at=created_at,
            title=title,
            content=content,
            source_url=str(source_url),
            invest_project_id=invest_project_id,
            message_id=message_id,
            assignment_id=assignment_id,
        )

        self.session.add(query)
        self.session.flush()
        self.session.refresh(query)
        return query

    def bulk_create_oper_news(self, data: list[OperNewsDTO]):
        stmt = insert(OperNewsModel).values([x.model_dump() for x in data])
        stmt = stmt.on_conflict_do_update(
            index_elements=["primavera_pk"],
            set_=dict({OperNewsModel.created_at: stmt.excluded.created_at}),
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_all_oper_news(self, invest_project_id: int):
        stmt = (
            select(OperNewsModel)
            .where(OperNewsModel.invest_project_id == invest_project_id)
            .order_by(OperNewsModel.created_at.desc())
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_all_assignments(self):
        stmt = select(OperNewsModel).where(OperNewsModel.assignment_id.isnot(None))
        result = self.session.execute(stmt).scalars().all()
        return result

    def update_link(self, assignment_id: int, link: str):
        stmt = (
            update(OperNewsModel)
            .where(OperNewsModel.assignment_id == assignment_id)
            .values(source_url=link)
        )
        self.session.execute(stmt)
        self.session.flush()
        self.session.execute(stmt)

    def get_assignments_count_by_message_oper_news(self, message_id: int):
        stmt = select(func.count(AssignmentModel.id)).where(
            AssignmentModel.message_id == message_id
        )
        result = self.session.execute(stmt).scalars().first()
        return result
