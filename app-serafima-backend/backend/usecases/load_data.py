from dataclasses import dataclass

from sqlalchemy.orm import Session

from database import SyncSessionFactory
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from services.confluence_memo import ConfluenceClient
from services.df.load_df_data import DataLoaderFromSerafimaService
from services.load_projects import compare_ods_operations_ids
from services.load_projects import load_projects_from_mdm
from services.load_projects import set_finished_plan_to_projects
from usecases.calendar.calendar import UpdateCalendarDataUseCase
from usecases.confluence.create_confluence_memo import ConfluenceMemoCreateUseCase
from usecases.news.create_milestone_news import CreateMilestoneNewsUseCase
from usecases.news.create_primavera_news import CreatePrimaveraNewsUseCase


@dataclass
class DataLoaderUseCase:
    confluence_client: ConfluenceClient
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        self.sync_data_with_mdm()
        self.create_confluence_memo()
        self.sync_df_data_with_db()
        self.update_calendar_data()

    def sync_data_with_mdm(self):
        load_projects_from_mdm()
        set_finished_plan_to_projects()
        compare_ods_operations_ids()

    def create_confluence_memo(self):
        memo_use_case = ConfluenceMemoCreateUseCase(
            self.confluence_client, self.uow_manager
        )
        memo_use_case()

    def sync_df_data_with_db(self):
        DataLoaderFromSerafimaService().sync_data()

    def update_calendar_data(self):
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            update_usecase = UpdateCalendarDataUseCase(uow_manager)
            update_usecase()


@dataclass
class NewsLoader:
    ods_session: Session
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        self.download_primavera_news()
        self.download_milestone_news()

    def download_primavera_news(self):
        news_use_case = CreatePrimaveraNewsUseCase(self.ods_session, self.uow_manager)
        news_use_case()

    def download_milestone_news(self):
        news_use_case = CreateMilestoneNewsUseCase(self.ods_session, self.uow_manager)
        news_use_case()
