from sqlalchemy.orm import Session

from repositories.investment_projects import SyncInvestmentProjectsRepository
from schemas.projects.investment_project import InvestmentProject


def get_investment_projects_list(
    session: Session,
) -> list[InvestmentProject]:
    investment_project_repo = SyncInvestmentProjectsRepository(session)

    objs = investment_project_repo.get_all_with_project_count()
    objs = [InvestmentProject.model_validate(obj) for obj in objs]

    return objs
