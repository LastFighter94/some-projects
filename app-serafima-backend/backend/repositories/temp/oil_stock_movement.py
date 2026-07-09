from datetime import datetime
from typing import Optional
from typing import Sequence

from sqlalchemy import delete
from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from enums.oil_stock import OilStockCategoryEnum
from exceptions.api import OilStockMovementDataError
from exceptions.api import OilStockMovementNotFound
from models.temp.oil_stock_movement import OilStockMovementModel
from schemas.temp.oil_stock_movement import OilStockMovementUpsert


class SyncOilStockMovementRepository:
    def __init__(self, session: Session):
        self.session = session

    def upsert(self, to_upsert_list: list[OilStockMovementUpsert], user_id: int) -> int:
        try:
            for osm in to_upsert_list:
                query = f"""
                    INSERT INTO temp.oil_stock_movement_month (year, action_date, data_type, p1, p2, p3, p4, summ, investment_project_id, category, user_id)
                    VALUES (0, '{osm.action_date}', '{osm.data_type}',
                    {osm.p1}, {osm.p2}, {osm.p3}, {osm.p4}, {osm.summ}, {osm.investment_project.id}, '{osm.category}', '{user_id}')
                    ON CONFLICT (action_date, data_type, year, investment_project_id, category)
                    DO UPDATE SET
                    action_date = '{osm.action_date}',
                    data_type = '{osm.data_type}',
                    year = 0,
                    p1 = {osm.p1},
                    p2 = {osm.p2},
                    p3 = {osm.p3},
                    p4 = {osm.p4},
                    summ = {osm.summ},
                    created_at = NOW(),
                    investment_project_id = {osm.investment_project.id},
                    category = '{osm.category}';
                """
                self.session.execute(text(query))
            self.session.commit()
        except Exception as exc:
            raise OilStockMovementDataError(str(exc))

        return len(to_upsert_list)

    def get_all(
        self,
        start_date: Optional[datetime],
        end_date: Optional[datetime],
        order: str = "asc",
        category: str = OilStockCategoryEnum.OIL,
        inverstment_project_id: Optional[int] = None,
    ) -> Sequence[OilStockMovementModel]:
        if inverstment_project_id:
            stmt = select(OilStockMovementModel).where(
                OilStockMovementModel.category == category,
                OilStockMovementModel.investment_project_id == inverstment_project_id,
            )
        else:
            stmt = select(OilStockMovementModel).where(
                OilStockMovementModel.category == category
            )
        if start_date and end_date:
            stmt = stmt.where(
                OilStockMovementModel.action_date <= end_date,
                OilStockMovementModel.action_date >= start_date,
            )
        if order == "desc":
            stmt = stmt.order_by(OilStockMovementModel.action_date.desc())
        else:
            stmt = stmt.order_by(OilStockMovementModel.action_date)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(self, osm_id: int) -> OilStockMovementModel:
        stmt = (
            select(OilStockMovementModel)
            .where(OilStockMovementModel.id == osm_id)
            .order_by(OilStockMovementModel.id)
        )
        stmt = stmt.options(selectinload(OilStockMovementModel.investment_project))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise OilStockMovementNotFound
        return obj

    def delete_by_category_invest_project(
        self, category: str, investment_project_id: int
    ):
        stmt = delete(OilStockMovementModel).where(
            OilStockMovementModel.category == category,
            OilStockMovementModel.investment_project_id == investment_project_id,
        )
        self.session.execute(stmt)
        self.session.flush()
