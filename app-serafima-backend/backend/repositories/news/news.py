from dataclasses import dataclass

from sqlalchemy import and_
from sqlalchemy import func
from sqlalchemy import not_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from exceptions.api import InvestProjectNotFound
from exceptions.api import NewsNotFound
from models.news.news import NewsModel


@dataclass
class SyncNewsRepository:
    session: Session

    def news_id_validation(self, news_id: int):
        stmt = select(NewsModel).where(NewsModel.id == news_id)
        validation_result = self.session.execute(stmt).scalars().first()

        if not validation_result:
            raise NewsNotFound

    def invest_project_id_validation(self, invest_project_id: int):
        stmt = select(NewsModel).where(NewsModel.invest_project_id == invest_project_id)
        validation_result = self.session.execute(stmt).scalars().first()

        if not validation_result:
            raise InvestProjectNotFound

    def get_news_by_id(self, news_id: int):
        self.news_id_validation(news_id)
        stmt = select(NewsModel).where(
            NewsModel.id == news_id, not_(NewsModel.is_deleted)
        )
        result = self.session.execute(stmt).scalars().first()
        return result

    def get_news_count_by_invest_project_id(self, invest_project_id: int):
        stmt = select(func.count(NewsModel.id)).where(
            and_(
                NewsModel.invest_project_id == invest_project_id,
                not_(NewsModel.is_deleted),
            )
        )
        result = self.session.execute(stmt).scalars().first()
        return result

    def update_status(self, news_id: int, status: str):
        query = update(NewsModel).where(NewsModel.id == news_id).values(status=status)
        self.session.execute(query)
        self.session.flush()
        return self.get_news_by_id(news_id)
