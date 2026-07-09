from typing import Sequence

from sqlalchemy import delete
from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import ClusterDataError
from exceptions.api import ClusterNotFound
from models.projects.clusters import ClusterModel
from schemas.projects.clusters import ClusterCreate
from schemas.projects.clusters import ClusterUpdate


class SyncClustersRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, to_create: ClusterCreate) -> ClusterModel:
        new_obj = ClusterModel(
            name=to_create.name,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise ClusterDataError(str(exc.orig))
        return new_obj

    def update(
        self,
        cluster_id: int,
        to_update: ClusterUpdate,
    ) -> ClusterModel:
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=ClusterModel)
            .where(ClusterModel.id == cluster_id)
            .values(update_data)
        )
        self.session.execute(statement=update_stmt)
        self.session.flush()
        return self.get_by_id(cluster_id)

    def get_all(self) -> Sequence[ClusterModel]:
        stmt = select(ClusterModel).order_by(ClusterModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(
        self,
        cluster_id: int,
        need_inv_projects=False,
    ) -> ClusterModel:
        stmt = (
            select(ClusterModel)
            .where(ClusterModel.id == cluster_id)
            .order_by(ClusterModel.id)
        )
        if need_inv_projects:
            stmt = stmt.options(selectinload(ClusterModel.investment_projects))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise ClusterNotFound
        return obj

    def get_by_name(
        self,
        cluster_name: str,
        need_inv_projects=False,
        need_exc: bool = False,
    ) -> ClusterModel:
        if not cluster_name:
            return None
        stmt = select(ClusterModel)
        stmt = stmt.where(func.lower(ClusterModel.name) == cluster_name.lower())

        if need_inv_projects:
            stmt = stmt.options(selectinload(ClusterModel.investment_projects))

        stmt = stmt.order_by(ClusterModel.id)

        obj = self.session.execute(stmt).scalar_one_or_none()
        if need_exc and obj is None:
            raise ClusterNotFound
        return obj

    def delete(self, cluster_id: int):
        stmt = delete(ClusterModel).where(ClusterModel.id == cluster_id)
        self.session.execute(stmt)
