import pytest
from factories import InvestmentProjectFactory
from factories import MilestoneNewsFactory
from factories import OperNewsFactory
from fastapi import status

NEWS_URL = "/api/v1/news"

pytestmark = pytest.mark.truncate


def test_get_oper_news(client):
    invest_project = InvestmentProjectFactory()
    OperNewsFactory(invest_project=invest_project)
    OperNewsFactory(invest_project=invest_project)
    response = client.get(
        f"{NEWS_URL}?invest_project_id={invest_project.id}&is_oper=true"
    )

    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()["oper_news"]) == 2


def test_get_milestone_news(client):
    invest_project = InvestmentProjectFactory()
    MilestoneNewsFactory(invest_project=invest_project)
    MilestoneNewsFactory(invest_project=invest_project)

    response = client.get(
        f"{NEWS_URL}?invest_project_id={invest_project.id}&is_oper=false"
    )

    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()["milestone_news"]) == 2
