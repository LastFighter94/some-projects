from typing import Sequence

from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import PositionDataError
from exceptions.api import PositionHasUsersError
from exceptions.api import PositionNotFound
from models.users_access import PositionModel
from schemas.users.position import PositionCreate
from schemas.users.position import PositionUpdate


class SyncPositionsRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, to_create: PositionCreate) -> PositionModel:
        new_obj = PositionModel(
            name=to_create.name,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise PositionDataError(str(exc.orig))
        return new_obj

    def update(
        self,
        position_id: int,
        to_update: PositionUpdate,
    ) -> PositionModel:
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=PositionModel)
            .where(PositionModel.id == position_id)
            .values(update_data)
        )
        self.session.execute(statement=update_stmt)
        self.session.flush()
        return self.get_by_id(position_id)

    def get_all(self, is_deleted: bool = False) -> Sequence[PositionModel]:
        stmt = (
            select(PositionModel)
            .where(PositionModel.is_deleted == is_deleted)
            .order_by(PositionModel.id)
        )
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(
        self, position_id: int, need_users: bool = False, is_deleted: bool = False
    ) -> PositionModel:
        stmt = (
            select(PositionModel)
            .where(
                PositionModel.id == position_id, PositionModel.is_deleted == is_deleted
            )
            .order_by(PositionModel.id)
        )
        if need_users:
            stmt = stmt.options(selectinload(PositionModel.users))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise PositionNotFound
        return obj

    def delete(self, position_id: int):
        position = self.get_by_id(position_id, need_users=True)
        if position.users:
            raise PositionHasUsersError

        position.is_deleted = True
        self.session.flush()
