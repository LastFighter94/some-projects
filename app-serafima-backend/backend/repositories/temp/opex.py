from dataclasses import dataclass

from sqlalchemy import delete
from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.opex import AdditionalOpexModel
from models.temp.opex import OpexModel
from schemas.temp.opex import AdditionalOpexDTO


@dataclass
class SyncOpexRepository:
    session: Session

    def additional_opex_bulk_create(self, data: list[AdditionalOpexDTO]) -> None:
        stmt = insert(AdditionalOpexModel).values([x.model_dump() for x in data])
        self.session.execute(stmt)
        self.session.commit()

    def get_by_investment_id(self, investment_project_id: int):
        stmt = select(AdditionalOpexModel).where(
            AdditionalOpexModel.investment_project_id == investment_project_id
        )
        rows = self.session.execute(stmt).scalars().all()
        return rows

    def bulk_create(self, data: list[dict]) -> None:
        stmt = insert(OpexModel).values(data)

        stmt = stmt.on_conflict_do_update(
            index_elements=[
                "investment_project_id",
                "monitoring_id",
                "category",
                "month",
            ],
            set_={
                "value": stmt.excluded.value,
                "updated_at": func.now(),
            },
        )

        self.session.execute(stmt)

    def delete_additional_opex_by_investment_project(self, investment_project_id: int):
        stmt = delete(AdditionalOpexModel).where(
            AdditionalOpexModel.investment_project_id == investment_project_id
        )
        self.session.execute(stmt)

    def get_all(
        self,
        investment_project_id: int | None = None,
        monitoring_id: int | None = None,
    ) -> list[OpexModel]:
        stmt = select(OpexModel)

        if monitoring_id is not None:
            stmt = stmt.where(OpexModel.monitoring_id == monitoring_id)

        if investment_project_id is not None:
            stmt = stmt.where(OpexModel.investment_project_id == investment_project_id)

        rows = self.session.scalars(stmt).all()

        return list(rows)

    def get_uniq_monitoring(self) -> list[str]:
        stmt = select(OpexModel).distinct(OpexModel.monitoring_id)
        uniq_monitoring = self.session.execute(stmt).all()
        return [item[0].monitoring.full_name for item in uniq_monitoring]
