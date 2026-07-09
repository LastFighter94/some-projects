from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.total_production import TotalProductionModel
from schemas.temp.total_production import TotalProductionDTO


@dataclass
class TotalProductionRepository:
    session: Session

    def bulk_create_total_production(self, data: list[TotalProductionDTO]):
        stmt = insert(TotalProductionModel).values([x.model_dump() for x in data])
        stmt = stmt.on_conflict_do_update(
            index_elements=[
                "investment_project_id",
                "month_year",
                "monitoring_version",
                "category",
                "deposit",
            ],
            set_={
                TotalProductionModel.value: stmt.excluded.value,
                TotalProductionModel.updated_at: datetime.now(),
            },
        )
        self.session.execute(stmt)

    def get_total_production(
        self,
        investment_project_id: int,
        monitoring_version: str,
        category: str,
    ):
        stmt = select(TotalProductionModel).where(
            TotalProductionModel.investment_project_id == investment_project_id,
            TotalProductionModel.monitoring_version == monitoring_version,
            TotalProductionModel.category == category,
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_value_sum(
        self, investment_project_id: int, category: str, monitoring_version: str
    ):
        stmt = (
            select(
                func.sum(TotalProductionModel.value).label("deposit_sum"),
                TotalProductionModel.month_year,
            ).where(
                TotalProductionModel.investment_project_id == investment_project_id,
                TotalProductionModel.category == category,
                TotalProductionModel.monitoring_version == monitoring_version,
            )
        ).group_by(TotalProductionModel.month_year)
        result = self.session.execute(stmt).all()
        return result
