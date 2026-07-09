import pytest
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.projects.investment_projects import InvestmentProjectModel


@pytest.fixture
def get_invest_projects_from_db(session):
    def inner():
        return session.scalars(select(InvestmentProjectModel)).all()

    return inner


@pytest.fixture
def get_investment_project(session: Session):
    def inner(investment_project_id: int):
        stmt = select(InvestmentProjectModel).where(
            InvestmentProjectModel.id == investment_project_id
        )
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
