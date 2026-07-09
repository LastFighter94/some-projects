from typing import Sequence

from sqlalchemy import delete
from sqlalchemy import insert
from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import GRRDataError
from exceptions.api import GRRDataNotFound
from models.temp.grr.grr import GRRModel
from models.temp.grr.grr_season import GRRSeasonModel
from models.temp.grr.grr_status import GRRStatusModel
from models.temp.grr.grr_work_name import GRRWorkNameModel
from models.temp.grr.grr_work_type import GRRWorkTypeModel
from schemas.temp.grr import GRRCreate
from schemas.temp.grr import GRRSeasonCreate
from schemas.temp.grr import GRRStatusCreate
from schemas.temp.grr import GRRWorkNameCreate
from schemas.temp.grr import GRRWorkTypeCreate


class GRRRepository:
    def __init__(self, session: Session):
        self.session = session

    def create_grr(
        self,
        to_create_list: list[GRRCreate],
        invest_project_list: list = [],
        monitoing_id: int = None,
    ) -> int:
        if not to_create_list:
            return 0
        try:
            if invest_project_list and monitoing_id:
                del_query = delete(GRRModel).where(
                    GRRModel.investment_project_id.in_(invest_project_list),
                    GRRModel.monitoring_id == monitoing_id,
                )
                self.session.execute(del_query)
            query = insert(GRRModel).values([x.model_dump() for x in to_create_list])
            self.session.execute(query)
            self.session.commit()
        except Exception as exc:
            raise GRRDataError(str(exc))
        return len(to_create_list)

    def get_or_create_grr_season(self, to_create: GRRSeasonCreate) -> GRRSeasonModel:
        stmt = select(GRRSeasonModel).where(GRRSeasonModel.name == to_create.name)
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            result = GRRSeasonModel(name=to_create.name)
            self.session.add(result)
            self.session.flush()
        return result

    def get_or_create_grr_status(self, to_create: GRRStatusCreate) -> GRRStatusModel:
        if not to_create or not to_create.name:
            return None
        stmt = select(GRRStatusModel).where(GRRStatusModel.name == to_create.name)
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            result = GRRStatusModel(name=to_create.name)
            self.session.add(result)
            self.session.flush()
        return result

    def get_or_create_grr_work_type(
        self, to_create: GRRWorkTypeCreate
    ) -> GRRWorkTypeModel:
        stmt = select(GRRWorkTypeModel).where(GRRWorkTypeModel.name == to_create.name)
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            result = GRRWorkTypeModel(name=to_create.name)
            self.session.add(result)
            self.session.flush()
        return result

    def get_or_create_grr_work_name(
        self, to_create: GRRWorkNameCreate
    ) -> GRRWorkNameModel:
        stmt = select(GRRWorkNameModel).where(GRRWorkNameModel.name == to_create.name)
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            result = GRRWorkNameModel(name=to_create.name)
            self.session.add(result)
            self.session.flush()
        return result

    def get_all_grr(
        self,
        investment_project_id: int | None = None,
        monitoring_id: int | None = None,
    ) -> Sequence[GRRModel]:
        stmt = select(GRRModel)
        if investment_project_id:
            stmt = stmt.where(GRRModel.investment_project_id == investment_project_id)
        if monitoring_id:
            stmt = stmt.where(GRRModel.monitoring_id == monitoring_id)
        stmt = stmt.order_by(GRRModel.season_id, GRRModel.plan_start)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_grr_by_id(self, opkv_id: int) -> GRRModel:
        stmt = select(GRRModel).where(GRRModel.id == opkv_id).order_by(GRRModel.id)
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise GRRDataNotFound
        return obj

    def delete_grr(self, grr_id: int):
        stmt = delete(GRRModel).where(
            GRRModel.id == grr_id,
        )
        self.session.execute(stmt)
        self.session.flush()
