from dataclasses import dataclass

from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from mdm.dals.issues_value_DAL import SyncPrimaveraDAL
from schemas.news.milestone_news import MilestoneNewsDTO


@dataclass
class CreateMilestoneNewsUseCase:
    ods_session: Session
    uow_manager: SyncUnitOfWorkManager

    need_attribs = (
        "УникальныйИдентификатор",
        "ПроектПроектныйКод",
        "ОперацияИдентификатор",
        "ВехаДФ16",
        "ПроблемаПриоритет",
        "ПроблемаНаименование",
        "ПроблемаДатаРешения",
        "ПроблемаОтветственный",
        "ПроблемаСрокУстранения",
        "ПроблемаПричина",
        "ОперацияНаименование",
        "ПроблемаДатаВозникновения",
    )

    def __call__(self):
        with self.ods_session as ods_session:
            milestones = SyncPrimaveraDAL(ods_session)
            milestone_news = milestones.get_primavera_news(
                keyword="milestone", attribs=self.need_attribs
            )
            milestone_attribs = milestones.get_primavera_attribs()
            milestone_attribs_dict = {
                a.is_attrib_id: a.is_attrib_name for a in milestone_attribs
            }

            if milestone_news:
                milestone_grouped_dict = {n.is_row_id: [] for n in milestone_news}

            for news in milestone_news:
                if news.is_row_id in milestone_grouped_dict:
                    milestone_grouped_dict[news.is_row_id].append(
                        (
                            news.is_value_id,
                            news.is_id,
                            news.is_attrib_id,
                            news.is_value,
                            news.created,
                            milestone_attribs_dict.get(news.is_attrib_id),
                        )
                    )
                else:
                    milestone_grouped_dict[news.is_row_id] = [
                        (
                            news.is_value_id,
                            news.is_id,
                            news.is_attrib_id,
                            news.is_value,
                            news.created,
                            milestone_attribs_dict.get(news.is_attrib_id),
                        )
                    ]

            milestone_news_objs = []
            value_attribute = 3

            with self.uow_manager as uow:
                project_codes = list(
                    set(
                        [
                            v[value_attribute]
                            for row in milestone_grouped_dict.values()
                            for v in row
                            if "ПроектПроектныйКод" in v
                        ]
                    )
                )

                invest_projects_ids = (
                    uow.projects.get_invest_project_ids_by_project_codes(project_codes)
                )

                invest_project_ids_project_codes = {
                    invest_proj[1]: (invest_proj[0], invest_proj[1])
                    for invest_proj in invest_projects_ids
                }
                for k, v in milestone_grouped_dict.items():
                    created_at = [
                        row[value_attribute]
                        for row in v
                        if "ПроблемаДатаВозникновения" in row
                    ][0]
                    operation_id = [
                        row[value_attribute]
                        for row in v
                        if "ОперацияИдентификатор" in row
                    ][0]
                    name = [
                        row[value_attribute]
                        for row in v
                        if "ПроблемаНаименование" in row
                    ][0]
                    primavera_pk = [
                        row[value_attribute]
                        for row in v
                        if "УникальныйИдентификатор" in row
                    ][0]
                    problem_name = f"_{[row[value_attribute] for row in v if 'ПроблемаНаименование' in row][0]}"
                    problem_responsible = f"_{[row[value_attribute] for row in v if 'ПроблемаОтветственный' in row][0]}"
                    project = [
                        row[value_attribute] for row in v if "ПроектПроектныйКод" in row
                    ][0]
                    if problem_name == "_None":
                        problem_name = ""
                    if problem_responsible == "_None":
                        problem_responsible = ""
                    reason = f"{[row[value_attribute] for row in v if 'ОперацияНаименование' in row][0]}{problem_name}{problem_responsible}"
                    priority = [
                        row[value_attribute] for row in v if "ПроблемаПриоритет" in row
                    ][0]
                    responsibility = [
                        row[value_attribute]
                        for row in v
                        if "ПроблемаОтветственный" in row
                    ][0]
                    responsibility = responsibility.split("/")
                    if invest_project_ids_project_codes.get(project):
                        project_code = invest_project_ids_project_codes.get(project)[1]
                        invest_project_id = invest_project_ids_project_codes.get(
                            project_code
                        )[0]
                    else:
                        project_code = None
                        invest_project_id = None

                    milestone_news_objs.append(
                        MilestoneNewsDTO(
                            primavera_pk=primavera_pk,
                            operation_id=operation_id,
                            project_code=project_code,
                            created_at=created_at,
                            name=name,
                            reason=reason,
                            priority=priority,
                            responsibility=responsibility,
                            invest_project_id=invest_project_id,
                        ),
                    )
                if milestone_news_objs:
                    uow.milestone_news.bulk_create_milestone_news(milestone_news_objs)
