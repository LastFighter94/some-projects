from datetime import datetime

from sqlalchemy import delete
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from exceptions.api import UserReplacementError
from exceptions.api import UserReplacementNotFound
from models.users_access.user_replacement import UserReplacementModel
from models.users_access.user_replacement import UserReplacementStatus
from schemas.users.users_replace import UserReplacementCreate


class UsersReplacementRepository:
    def __init__(self, session: Session):
        self.session = session

    def _has_overlap(
        self, a_start: datetime, a_end: datetime, b_start: datetime, b_end: datetime
    ) -> bool:
        latest_start = max(a_start, b_start)
        earliest_end = min(a_end, b_end)
        return latest_start <= earliest_end

    def create(self, to_create: UserReplacementCreate) -> UserReplacementModel:
        to_check_list = self.get_by_user_id(to_create.replaced_user_id)
        for to_check in to_check_list:
            if self._has_overlap(
                to_check.start_date,
                to_check.end_date,
                to_create.start_date,
                to_create.end_date,
            ):
                raise UserReplacementError(
                    "В базе уже есть запись о замещении в указанный диапазон дат!"
                )

        new_obj = UserReplacementModel(
            start_date=to_create.start_date,
            end_date=to_create.end_date,
            replaced_user_id=to_create.replaced_user_id,
            replaces_user_id=to_create.replaces_user_id,
            status=UserReplacementStatus.NOT_STARTED.value,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UserReplacementError
        return new_obj

    def get_by_user_id(
        self, user_id: int, need_exc=False
    ) -> list[UserReplacementModel]:
        stmt = select(UserReplacementModel).where(
            UserReplacementModel.replaced_user_id == user_id,
        )
        obj_list = self.session.execute(stmt).scalars().all()
        if need_exc and not obj_list:
            raise UserReplacementNotFound
        return obj_list

    def get_by_id(self, replacement_id: int, need_exc=False) -> UserReplacementModel:
        stmt = select(UserReplacementModel).where(
            UserReplacementModel.id == replacement_id,
        )
        obj = self.session.execute(stmt).scalars().one_or_none()
        if need_exc and not obj:
            raise UserReplacementNotFound
        return obj

    def get_all(self) -> list[UserReplacementModel]:
        stmt = select(UserReplacementModel).order_by(UserReplacementModel.id)
        obj_list = self.session.execute(stmt).scalars().all()
        return obj_list

    def get_all_worked(self) -> list[UserReplacementModel]:
        stmt = select(UserReplacementModel).where(
            UserReplacementModel.status != UserReplacementStatus.COMPLETED
        )
        stmt = stmt.order_by(UserReplacementModel.id)
        obj_list = self.session.execute(stmt).scalars().all()
        return obj_list

    def delete(self, replacement_id: int):
        to_delete = delete(UserReplacementModel).where(
            UserReplacementModel.id == replacement_id
        )
        self.session.execute(to_delete)
