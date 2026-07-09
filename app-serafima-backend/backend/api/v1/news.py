from fastapi import APIRouter
from fastapi import Query

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.news.milestone_news import MilestoneNewsListResponse
from schemas.news.oper_news import OperNewsListResponse
from usecases.news.get_news import GetNewsUseCase

router = APIRouter()


@router.get("", response_model=OperNewsListResponse | MilestoneNewsListResponse)
def get_news(
    uow_manager: SyncUnitOfWorkManagerDep,
    invest_project_id: int,
    is_oper: bool = Query(True),
):
    if is_oper:
        news = GetNewsUseCase(uow_manager, invest_project_id, is_oper)
        result = news()
        return result
    else:
        news = GetNewsUseCase(uow_manager, invest_project_id, is_oper)
        result = news()
        return result
