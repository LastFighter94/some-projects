from dataclasses import dataclass

from sqlalchemy import delete
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from exceptions.api import OrderNotFoundError
from models.temp.timeline import TimelineModel
from schemas.temp.timeline import TimelineDTO


@dataclass
class TimelineRepository:
    session: Session

    def bulk_create_timeline(self, data: list[TimelineDTO]):
        stmt = (
            insert(TimelineModel)
            .values([x.model_dump() for x in data])
            .on_conflict_do_nothing()
        )
        self.session.execute(stmt)

    def delete_by_investment_project_id(
        self, investment_project_id: int, monitoring_id: int
    ):
        stmt = delete(TimelineModel).where(
            TimelineModel.investment_project_id == investment_project_id,
            TimelineModel.monitoring_id == monitoring_id,
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_by_investment_project_id(
        self,
        investment_project_id: int,
        monitoring_id: int | None,
        order: str,
    ):
        if order not in ["asc", "desc"]:
            raise OrderNotFoundError
        match order:
            case "asc":
                stmt = select(TimelineModel).where(
                    TimelineModel.investment_project_id == investment_project_id,
                )
                if monitoring_id:
                    stmt = stmt.where(
                        TimelineModel.monitoring_id == monitoring_id,
                    )
                stmt = stmt.order_by(TimelineModel.date.asc())
            case "desc":
                stmt = select(TimelineModel).where(
                    TimelineModel.investment_project_id == investment_project_id,
                )
                if monitoring_id:
                    stmt = stmt.where(
                        TimelineModel.monitoring_id == monitoring_id,
                    )
                stmt = stmt.order_by(TimelineModel.date.desc())
        result = self.session.execute(stmt).scalars().all()
        return result
