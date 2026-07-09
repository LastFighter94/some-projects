from sqlalchemy import delete
from sqlalchemy import insert
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from exceptions.api import UsersRolesError
from exceptions.api import UsersRolesNotFound
from models.users_access import UsersRolesModel


class SyncUsersRolesRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(
        self, user_id: int, role_id: int, investment_project_id: int
    ) -> UsersRolesModel:
        new_obj = UsersRolesModel(
            user_id=user_id,
            role_id=role_id,
            investment_project_id=investment_project_id,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UsersRolesError
        return new_obj

    def get_or_create(
        self, user_id: int, role_id: int, investment_project_id: int
    ) -> UsersRolesModel:
        if link := self.get_by_id_or_none(user_id, role_id, investment_project_id):
            return link
        new_obj = UsersRolesModel(
            user_id=user_id,
            role_id=role_id,
            investment_project_id=investment_project_id,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UsersRolesError
        return new_obj

    def get_by_id_or_none(
        self, user_id: int, role_id: int, investment_project_id: int
    ) -> UsersRolesModel:
        stmt = select(UsersRolesModel).where(
            UsersRolesModel.user_id == user_id,
            UsersRolesModel.role_id == role_id,
            UsersRolesModel.investment_project_id == investment_project_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def get_by_id(
        self, user_id: int, role_id: int, investment_project_id: int
    ) -> UsersRolesModel:
        stmt = select(UsersRolesModel).where(
            UsersRolesModel.user_id == user_id,
            UsersRolesModel.role_id == role_id,
            UsersRolesModel.investment_project_id == investment_project_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise UsersRolesNotFound
        return obj

    def delete(self, user_id: int, role_id: int, investment_project_id: int):
        to_delete = self.get_by_id(
            user_id=user_id,
            role_id=role_id,
            investment_project_id=investment_project_id,
        )
        self.session.delete(to_delete)
        self.session.flush()

    def get_invest_project_ids_with_roles_by_user_id(self, user_id: int) -> list[int]:
        stmt = (
            select(UsersRolesModel.investment_project_id)
            .distinct(UsersRolesModel.investment_project_id)
            .where(UsersRolesModel.user_id == user_id)
        )
        result = self.session.scalars(stmt).all()
        return result

    def get_role_id_for_investment_project(
        self, user_id: int, investment_project_id: int
    ) -> list[int]:
        stmt = (
            select(UsersRolesModel.role_id)
            .distinct(UsersRolesModel.role_id)
            .where(
                UsersRolesModel.user_id == user_id,
                UsersRolesModel.investment_project_id == investment_project_id,
            )
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def remove_role_links(self, role_id: int):
        stmt = delete(UsersRolesModel).where(UsersRolesModel.role_id == role_id)
        self.session.execute(stmt)
        self.session.flush()

    def transit_roles_to_user_replace(self, from_user_id: int, to_user_id: int):
        stmt = select(
            UsersRolesModel.role_id, UsersRolesModel.investment_project_id
        ).where(UsersRolesModel.user_id == from_user_id)
        from_set = set()
        for item in self.session.execute(stmt).all():
            from_set.add(item)

        stmt = select(
            UsersRolesModel.role_id, UsersRolesModel.investment_project_id
        ).where(UsersRolesModel.user_id == to_user_id)
        to_set = set()
        for item in self.session.execute(stmt).all():
            to_set.add(item)

        result_set = from_set.difference(to_set)

        _values = []
        for role_id, inv_project_id in result_set:
            _values.append(
                {
                    "user_id": to_user_id,
                    "role_id": role_id,
                    "investment_project_id": inv_project_id,
                    "is_replaced": True,
                }
            )

        if not _values:
            return

        stmt = insert(UsersRolesModel).values(_values)
        self.session.execute(stmt)

    def remove_roles_from_user_replace(self, from_user_id: int):
        stmt = delete(UsersRolesModel).where(
            UsersRolesModel.user_id == from_user_id,
            UsersRolesModel.is_replaced == True,  # noqa
        )
        self.session.execute(stmt)
