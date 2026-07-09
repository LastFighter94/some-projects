from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.gas_production import GasProductionModel
from schemas.temp.gas_production import GasProductionDTO


@dataclass
class GasProductionRepository:
    session: Session

    def bulk_create_gas_production(self, data: list[GasProductionDTO]):
        stmt = insert(GasProductionModel).values([x.model_dump() for x in data])
        stmt = stmt.on_conflict_do_update(
            index_elements=["investment_project_id", "monitoring_id", "category"],
            set_={
                GasProductionModel.updated_at: stmt.excluded.updated_at,
                GasProductionModel.comment: stmt.excluded.comment,
                GasProductionModel.value: stmt.excluded.value,
            },
        )
        self.session.execute(stmt)

    def get_all(
        self, invest_project_id: int, monitoring_id: int | None = None
    ) -> list[GasProductionModel]:
        stmt = select(GasProductionModel).where(
            GasProductionModel.investment_project_id == invest_project_id
        )
        if monitoring_id:
            stmt = stmt.where(GasProductionModel.monitoring_id == monitoring_id)
        stmt = stmt.order_by(GasProductionModel.id)

        result = self.session.execute(stmt).scalars().all()
        return result
