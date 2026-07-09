from fastapi import APIRouter
from fastapi import Response

from api.v1.depends import ConfluenceClientDep
from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.load_data import DataLoaderUseCase
from usecases.load_data import NewsLoader

router = APIRouter()


@router.post("/data_loader")
def load_data_from_databases(
    confluence_client: ConfluenceClientDep, uow_manager: SyncUnitOfWorkManagerDep
):
    load_data = DataLoaderUseCase(confluence_client, uow_manager)
    load_data()
    return Response(status_code=200)


@router.post("/news_loader")
def load_news_from_database(
    ods_session: SyncODSSessionDep, uow_manager: SyncUnitOfWorkManagerDep
):
    load_news = NewsLoader(ods_session, uow_manager)
    load_news()
    return Response(status_code=200)
