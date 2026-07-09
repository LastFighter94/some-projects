from typing import List

from schemas import ConfBaseModel
from schemas.projects.clusters import ClusterResponse


class InvestmentProject(ConfBaseModel):
    id: int
    name: str
    description: str | None = None
    projects_count: int = 0
    cluster: ClusterResponse | None = None


class InvestmentProjectsListResponse(ConfBaseModel):
    investment_projects: list[InvestmentProject]


class UsersInvestmentProjectsData(ConfBaseModel):
    user_id: int
    projects_id: List[int] = []


class InvestmentProjectShortResponse(ConfBaseModel):
    id: int
    name: str
    description: str | None = None
    cluster: ClusterResponse | None = None
