import pytest
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from models.users_access.users import UserModel


@pytest.fixture
def get_users_roles(session):
    def inner(obj: UserModel) -> UserModel:
        stmt = (
            select(UserModel)
            .where(UserModel.id == obj.id)
            .options(selectinload(UserModel.roles))
        )
        user_with_roles = session.execute(stmt).scalar_one_or_none()

        roles = user_with_roles.roles if user_with_roles else []
        return roles

    return inner


@pytest.fixture
def get_users_positions(session):
    def inner(obj: UserModel):
        stmt = (
            select(UserModel)
            .where(UserModel.id == obj.id)
            .options(selectinload(UserModel.positions))
        )
        user_with_positions = session.execute(stmt).scalar_one_or_none()
        positions = user_with_positions.positions if user_with_positions else []
        return positions

    return inner


@pytest.fixture
def get_users_investment_projects(session):
    def inner(obj: UserModel):
        stmt = (
            select(UserModel)
            .where(UserModel.id == obj.id)
            .options(selectinload(UserModel.investment_projects))
        )
        user_with_projects = session.execute(stmt).scalar_one_or_none()
        investment_projects = (
            user_with_projects.investment_projects if user_with_projects else []
        )
        return investment_projects

    return inner


@pytest.fixture
def create_test_user(session, test_user_data):
    def inner():
        user_data = dict(test_user_data)

        stmt = select(UserModel).where(UserModel.sub == user_data["sub"])
        existing_user = session.execute(stmt).scalar_one_or_none()

        if existing_user:
            return existing_user
        else:
            user = UserModel(**user_data)
            session.add(user)
            session.flush()
            return user

    return inner


@pytest.fixture
def get_user_by_sub(session):
    def inner(sub):
        stmt = select(UserModel).where(UserModel.sub == str(sub))
        return session.execute(stmt).scalar_one_or_none()

    return inner


@pytest.fixture
def get_user_by_work_email(session):
    def inner(work_email: str):
        stmt = select(UserModel).where(UserModel.work_email == work_email.lower())
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
