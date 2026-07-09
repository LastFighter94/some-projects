from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from exceptions.api import UsersPositionsError
from exceptions.api import UsersPositionsExistsError
from exceptions.api import UsersPositionsNotFound
from models.users_access import UsersPositionsModel


class SyncUsersPositionsRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, user_id: int, position_id: int) -> UsersPositionsModel:
        new_obj = UsersPositionsModel(
            user_id=user_id,
            position_id=position_id,
        )
        try:
            self._check_positions_count(user_id)
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UsersPositionsError
        return new_obj

    def update(self, user_id: int, position_id: int):
        stmt = (
            update(UsersPositionsModel)
            .where(UsersPositionsModel.user_id == user_id)
            .values(position_id=position_id)
        )
        try:
            self.session.execute(stmt)
            self.session.flush()
        except IntegrityError:
            raise UsersPositionsError

    def get_by_id(self, user_id: int, position_id: int) -> UsersPositionsModel:
        stmt = select(UsersPositionsModel).where(
            UsersPositionsModel.user_id == user_id,
            UsersPositionsModel.position_id == position_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise UsersPositionsNotFound
        return obj

    def _check_positions_count(self, user_id: int):
        stmt = (
            select(UsersPositionsModel)
            .where(
                UsersPositionsModel.user_id == user_id,
            )
            .subquery()
        )
        count = self.session.scalar(select(func.count()).select_from(stmt))
        if count:
            raise UsersPositionsExistsError()

    def delete(self, user_id: int, position_id: int):
        to_delete = self.get_by_id(user_id=user_id, position_id=position_id)
        self.session.delete(to_delete)
        self.session.flush()
