from typing import Any
from typing import Sequence
from typing import TYPE_CHECKING

from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import UserDataError
from exceptions.api import UserNotFound
from models import UserAssignmentsHistoryModel
from models.users_access import UserModel


if TYPE_CHECKING:
    from services.auth_tokens import AuthUser


class SyncUsersRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(
        self,
        login: str,
        work_email: str,
        first_name: str,
        last_name: str,
        email: str | None = None,
        patronymic: str | None = None,
    ) -> UserModel:
        new_obj = UserModel(
            login=login,
            work_email=work_email,
            email=email,
            first_name=first_name,
            last_name=last_name,
            patronymic=patronymic,
        )

        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise UserDataError(str(exc.orig))

        return new_obj

    def create_from_token(self, to_create: "AuthUser") -> UserModel:
        new_obj = UserModel(
            sub=to_create.sub,
            login=to_create.login,
            work_email=to_create.work_email,
            email=to_create.email,
            first_name=to_create.first_name,
            last_name=to_create.last_name,
            patronymic=to_create.patronymic,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise UserDataError(str(exc.orig))
        return new_obj

    def update(
        self, user_to_update: UserModel, update_data: dict[str, Any]
    ) -> UserModel:
        for key, value in update_data.items():
            if hasattr(user_to_update, key):
                setattr(user_to_update, key, value)

        try:
            self.session.add(user_to_update)
            self.session.flush()
        except IntegrityError as exc:
            raise UserDataError(str(exc.orig))

        return user_to_update

    def update_from_token(
        self,
        user_id: int,
        to_update: "AuthUser",
    ) -> UserModel | None:
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=UserModel).where(UserModel.id == user_id).values(update_data)
        )
        try:
            self.session.execute(statement=update_stmt)
            self.session.flush()
        except IntegrityError as exc:
            raise UserDataError(str(exc.orig))
        return self.get_by_id(user_id, need_roles=False)

    def delete(self, user_id: int):
        user = self.get_by_id(user_id)
        if user:
            user.is_deleted = True
        self.session.flush()

    def get_all(
        self,
        need_roles=False,
        need_users_roles=False,
        need_positions=False,
        need_projects=True,
        is_deleted=False,
    ) -> Sequence[UserModel]:
        stmt = (
            select(UserModel)
            .where(UserModel.is_deleted == is_deleted)
            .order_by(UserModel.id)
        )

        if need_roles:
            stmt = stmt.options(selectinload(UserModel.roles))
        if need_users_roles:
            stmt = stmt.options(selectinload(UserModel.users_roles))
        if need_positions:
            stmt = stmt.options(selectinload(UserModel.positions))
        if need_projects:
            stmt = stmt.options(selectinload(UserModel.investment_projects))

        result = self.session.execute(stmt)
        return result.scalars().all()

    def refresh(self, user: UserModel) -> UserModel:
        self.session.refresh(user)
        return user

    def get_by_id(
        self,
        user_id: int,
        need_roles: bool = False,
        need_positions: bool = False,
        need_projects: bool = False,
        need_history: bool = False,
        need_users_roles: bool = False,
        action_type: str | None = None,
        is_deleted: bool = False,
    ) -> UserModel:
        stmt = select(UserModel).where(
            UserModel.id == user_id,
            UserModel.is_deleted == is_deleted,
        )
        if need_roles:
            stmt = stmt.options(selectinload(UserModel.roles))
        if need_users_roles:
            stmt = stmt.options(selectinload(UserModel.users_roles))
        if need_positions:
            stmt = stmt.options(selectinload(UserModel.positions))
        if need_projects:
            stmt = stmt.options(selectinload(UserModel.investment_projects))
        if need_history:
            history_field = UserModel.assignment_history
            if action_type:
                history_field = history_field.and_(
                    UserAssignmentsHistoryModel.action_type == action_type
                )
            stmt = stmt.options(selectinload(history_field))

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise UserNotFound
        return obj

    def get_by_sub(
        self,
        user_sub: int,
        need_roles: bool = False,
        need_positions: bool = False,
        need_projects: bool = False,
        need_history: bool = False,
        need_users_roles: bool = False,
        action_type: str | None = None,
    ) -> UserModel | None:
        stmt = select(UserModel).where(
            UserModel.is_deleted == False,  # noqa
            UserModel.sub == user_sub,
        )
        if need_roles:
            stmt = stmt.options(selectinload(UserModel.roles))
        if need_users_roles:
            stmt = stmt.options(selectinload(UserModel.users_roles))
        if need_positions:
            stmt = stmt.options(selectinload(UserModel.positions))
        if need_projects:
            stmt = stmt.options(selectinload(UserModel.investment_projects))
        if need_history:
            history_field = UserModel.assignment_history
            if action_type:
                history_field = history_field.and_(
                    UserAssignmentsHistoryModel.action_type == action_type
                )
            stmt = stmt.options(selectinload(history_field))
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def get_all_by_work_emails(
        self, work_email_list: list[str] = []
    ) -> Sequence[UserModel]:
        stmt = (
            select(UserModel)
            .where(UserModel.is_deleted == False)  # noqa
            .where(UserModel.work_email.in_(work_email_list))
        )

        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_work_email(self, work_email: str) -> UserModel | None:
        stmt = select(UserModel).where(
            UserModel.is_deleted == False,  # noqa
            UserModel.work_email == work_email,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj
