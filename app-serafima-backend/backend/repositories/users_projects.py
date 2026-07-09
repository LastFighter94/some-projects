from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from exceptions.api import UsersProjectsError
from exceptions.api import UsersProjectsNotFound
from models.projects.investment_projects import UsersProjectsModel
from models.users_access import UsersRolesModel


class SyncUsersProjectsRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, user_id: int, project_id: int) -> UsersRolesModel:
        new_obj = UsersProjectsModel(
            user_id=user_id,
            project_id=project_id,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UsersProjectsError
        return new_obj

    def get_or_create(self, user_id: int, project_id: int) -> UsersRolesModel:
        if link := self.get_by_id_or_none(user_id, project_id):
            return link
        new_obj = UsersProjectsModel(
            user_id=user_id,
            project_id=project_id,
        )
        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError:
            raise UsersProjectsError
        return new_obj

    def get_by_id_or_none(self, user_id: int, project_id: int) -> UsersRolesModel:
        stmt = select(UsersProjectsModel).where(
            UsersProjectsModel.user_id == user_id,
            UsersProjectsModel.project_id == project_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def get_by_id(self, user_id: int, project_id: int) -> UsersRolesModel:
        stmt = select(UsersProjectsModel).where(
            UsersProjectsModel.user_id == user_id,
            UsersProjectsModel.project_id == project_id,
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise UsersProjectsNotFound
        return obj

    def delete(self, user_id: int, project_id: int):
        to_delete = self.get_by_id(user_id=user_id, project_id=project_id)
        self.session.delete(to_delete)
        self.session.flush()
