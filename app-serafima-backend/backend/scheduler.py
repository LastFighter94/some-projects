from time import sleep

import schedule
from loguru import logger
from pytz import timezone

from database import SyncODSSessionFactory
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
from usecases.tasks_1c_do.download_tasks_1c_do import Download1cTasks
from usecases.temp.download_monitoring import DownloadMonitoringVersionsUseCase
from usecases.temp.factor_analysis.download_factor_analysis import (
    DownloadFactorAnalysis,
)
from usecases.users.get_users import CheckUsersReplacementPolicyUseCase


def sync_data_with_mdm():
    load_projects_from_mdm()
    logger.info("load_projects_from_mdm == OK!")
    set_finished_plan_to_projects()
    logger.info("set_finished_plan_to_projects == OK!")
    compare_ods_operations_ids()
    logger.info("compare_ods_operations_ids == OK!")


def create_confluence_memo():
    client = ConfluenceClient()
    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)
        uow_manager = SyncUnitOfWorkManager(uow)
        memo_use_case = ConfluenceMemoCreateUseCase(client, uow_manager)
        memo_use_case()
    logger.info("create_confluence_memo == OK!")


def sync_df_data_with_db():
    try:
        DataLoaderFromSerafimaService().sync_data()
    except Exception as exc:
        logger.error(f"sync_df_data_with_db error: {exc}")
    logger.info("sync_df_data_with_db == OK!")


def download_primavera_news():
    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)
        uow_manager = SyncUnitOfWorkManager(uow)
        news_use_case = CreatePrimaveraNewsUseCase(SyncODSSessionFactory(), uow_manager)
        news_use_case()
    logger.info("download_primavera_news == OK!")


def download_milestone_news():
    try:
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            news_use_case = CreateMilestoneNewsUseCase(
                SyncODSSessionFactory(), uow_manager
            )
            news_use_case()
    except Exception as exc:
        logger.error(f"download_milestone_news error: {exc}")
    logger.info("download_milestone_news == OK!")


def download_monitoring_versions():
    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)
        uow_manager = SyncUnitOfWorkManager(uow)
        download_monitoring = DownloadMonitoringVersionsUseCase(uow_manager)
        download_monitoring()
    logger.info("download_monitoring_versions == OK!")


def update_calendar_data():
    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)
        uow_manager = SyncUnitOfWorkManager(uow)
        update_usecase = UpdateCalendarDataUseCase(uow_manager)
        update_usecase()
    logger.info("update_calendar_data == OK!")


def check_user_replacement_policy():
    with SyncSessionFactory() as session:
        uow = SyncUnitOfWork(session)
        uow_manager = SyncUnitOfWorkManager(uow)
        usecase = CheckUsersReplacementPolicyUseCase(uow_manager)
        usecase()
    logger.info("check_user_replacement_policy == OK!")


def download_1c_tasks_do():
    try:
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            tasks_1c_use_case = Download1cTasks(uow_manager, SyncODSSessionFactory())
            tasks_1c_use_case()
    except Exception as exc:
        logger.error(f"download_1c_tasks_do error: {exc}")
    logger.info("download_1c_tasks_do == OK!")


def generate_static_xlsx_df_reports():
    try:
        DataLoaderFromSerafimaService().generate_df_reports()
    except Exception as exc:
        logger.error(f"generate_static_xlsx_df_reports error: {exc}")
    logger.info("generate_static_xlsx_df_reports == OK!")


def download_factor_analysis():
    try:
        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            factor_analysis_use_case = DownloadFactorAnalysis(
                uow_manager, SyncODSSessionFactory()
            )
            factor_analysis_use_case()
    except Exception as exc:
        logger.error(f"download_factor_analysis error: {exc}")
    logger.info("download_factor_analysis == OK!")


def main():
    schedule.every(24).hours.do(sync_data_with_mdm)
    schedule.every(24).hours.do(create_confluence_memo)
    schedule.every(24).hours.do(download_primavera_news)
    schedule.every(24).hours.do(download_milestone_news)
    schedule.every(4).hours.do(update_calendar_data)
    schedule.every().day.at("08:05", timezone("Asia/Irkutsk")).do(
        download_monitoring_versions
    )
    schedule.every().day.at("00:05", timezone("Asia/Irkutsk")).do(
        check_user_replacement_policy
    )
    schedule.every().day.at("07:30", timezone("Asia/Irkutsk")).do(sync_df_data_with_db)
    schedule.every().day.at("17:40", timezone("Asia/Irkutsk")).do(sync_df_data_with_db)
    schedule.every().day.at("08:00", timezone("Asia/Irkutsk")).do(download_1c_tasks_do)
    schedule.every().day.at("12:00", timezone("Asia/Irkutsk")).do(download_1c_tasks_do)
    schedule.every().day.at("16:00", timezone("Asia/Irkutsk")).do(download_1c_tasks_do)
    schedule.every().day.at("20:00", timezone("Asia/Irkutsk")).do(download_1c_tasks_do)
    schedule.every().day.at("03:00", timezone("Asia/Irkutsk")).do(
        generate_static_xlsx_df_reports
    )
    schedule.every().day.at("08:10", timezone("Asia/Irkutsk")).do(
        download_factor_analysis
    )

    # Делаем первый запуск при старте (пока отключили)
    # schedule.run_all()

    while True:
        schedule.run_pending()
        # оживаем каждые полчаса
        logger.info("Scheduler is working!")
        sleep(30 * 60)


if __name__ == "__main__":
    main()
