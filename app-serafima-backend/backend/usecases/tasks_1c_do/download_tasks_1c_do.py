import json
from dataclasses import dataclass
from http import HTTPStatus

import requests
from loguru import logger
from ratelimit import limits
from ratelimit import sleep_and_retry
from sqlalchemy.orm import session

from database.unit_of_work import SyncUnitOfWorkManager
from mdm.dals.ods import OdsDAL
from schemas.tasks_1c_do import Tasks1cDoDTO


@dataclass
class Download1cTasks:
    uow_manager: SyncUnitOfWorkManager
    ods_session: session

    def __call__(self):
        tasks = self.get_tasks()

        projects_codes = list(set([task.get("project_code") for task in tasks]))

        with self.ods_session as ods_session:
            try:
                invest_projects_dal = OdsDAL(ods_session)
                investment_projects_names = (
                    invest_projects_dal.get_invest_project_names_by_project_codes(
                        projects_codes
                    )
                )
                investment_projects_names_list = [
                    v for v in investment_projects_names.values()
                ]
            except Exception as e:
                logger.error(f"Ошибка получения названий инвестиционных проектов: {e}")

        with self.uow_manager as uow:
            investment_project_ids = uow.invest_projects.get_ids_by_names(
                investment_projects_names_list
            )
        investment_project_names_ids = {
            k: v
            for k, v in zip(investment_projects_names.keys(), investment_project_ids)
        }

        tasks_objs = []
        for task in tasks:
            project_code = task.get("project_code")
            if investment_project_names_ids.get(project_code):
                investment_project_id = investment_project_names_ids.get(project_code)[
                    0
                ]
            else:
                investment_project_id = None
            tasks_objs.append(
                Tasks1cDoDTO(
                    author=task.get("author"),
                    executor=task.get("executor"),
                    delegated_by=task.get("delegated_by"),
                    task_title=task.get("topic"),
                    task_description=task.get("content"),
                    deadline=task.get("deadline"),
                    state=task.get("state"),
                    link=task.get("link"),
                    main_task_link=task.get("main_task_link"),
                    document_type=task.get("document_type"),
                    project_code=project_code,
                    is_deleted=task.get("is_deleted"),
                    completion_date=task.get("completion_date"),
                    report=task.get("report"),
                    creation_date=task.get("creation_date"),
                    organization=task.get("organization"),
                    document_kind=task.get("documents_kind"),
                    investment_project_id=investment_project_id,
                )
            )
        tasks_objs = [
            item
            for item in tasks_objs
            if item.document_kind == "Инвестиционные проекты"
        ]
        logger.info(f"Количество задач для загрузки: {len(tasks_objs)}")
        for i in range(0, len(tasks_objs), 2000):
            with self.uow_manager as uow:
                uow.tasks_1c_do.bulk_create_tasks_1c_do(tasks_objs[i : i + 2000])

    @sleep_and_retry
    @limits(calls=100, period=60)  # 100 запросов в минуту
    def get_tasks(self):
        all_tasks = []
        rows_count = self.get_rows_count()
        for offset in range(0, rows_count, 20000):
            data = {"limit": 20000, "offset": offset}

            headers = {"content-type": "application/json"}

            response = requests.post(
                "https://dl-data.dl.irkutskoil.ru/data/dwh_sqlserver/order_control",
                data=json.dumps(data),
                headers=headers,
                verify=False,
            )
            if response.status_code != HTTPStatus.OK:
                logger.error(f"Ошибка в запросе: {response.text}")
            try:
                all_tasks.extend(response.json()["data"])
            except Exception as e:
                logger.error(f"Ошибка парсинга: {e}")
        return all_tasks

    @staticmethod
    def get_rows_count():
        headers = {"content-type": "application/json"}

        response = requests.post(
            "https://dl-data.dl.irkutskoil.ru/data/dwh_sqlserver/order_control/count",
            headers=headers,
            verify=False,
        )

        return response.json()["rowscount"]
