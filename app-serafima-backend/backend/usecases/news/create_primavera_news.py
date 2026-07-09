from dataclasses import dataclass

from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from enums.news import OperNewsSourceEnum
from mdm.dals.issues_value_DAL import SyncPrimaveraDAL
from schemas.news.oper_news import OperNewsDTO


@dataclass
class CreatePrimaveraNewsUseCase:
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
        primavera_grouped_dict = {}
        with self.ods_session as ods_session:
            primavera = SyncPrimaveraDAL(ods_session)
            primavera_news = primavera.get_primavera_news(
                keyword="oper", attribs=self.need_attribs
            )
            primavera_attribs = primavera.get_primavera_attribs()
            primavera_attribs_dict = {
                a.is_attrib_id: a.is_attrib_name for a in primavera_attribs
            }

        if primavera_news:
            primavera_grouped_dict = {n.is_row_id: [] for n in primavera_news}

        for news in primavera_news:
            if news.is_row_id in primavera_grouped_dict:
                primavera_grouped_dict[news.is_row_id].append(
                    (
                        news.is_value_id,
                        news.is_id,
                        news.is_attrib_id,
                        news.is_value,
                        news.created,
                        primavera_attribs_dict.get(news.is_attrib_id),
                    )
                )
            else:
                primavera_grouped_dict[news.is_row_id] = [
                    (
                        news.is_value_id,
                        news.is_id,
                        news.is_attrib_id,
                        news.is_value,
                        news.created,
                        primavera_attribs_dict.get(news.is_attrib_id),
                    )
                ]

        primavera_news_objs = []
        value_attribute = 3

        with self.uow_manager as uow:
            project_codes = list(
                set(
                    [
                        v[value_attribute]
                        for row in primavera_grouped_dict.values()
                        for v in row
                        if "ПроектПроектныйКод" in v
                    ]
                )
            )

            invest_projects_ids = uow.projects.get_invest_project_ids_by_project_codes(
                project_codes
            )
            invest_project_ids_project_codes = {
                invest_proj[1]: invest_proj[0] for invest_proj in invest_projects_ids
            }

            for k, v in primavera_grouped_dict.items():
                is_critical = (
                    True
                    if [
                        row[value_attribute] for row in v if "ПроблемаПриоритет" in row
                    ][0]
                    == "PT_High"
                    else False
                )
                created_at = [
                    row[value_attribute]
                    for row in v
                    if "ПроблемаДатаВозникновения" in row
                ][0]
                title = [
                    row[value_attribute] for row in v if "ОперацияНаименование" in row
                ][0]
                problem_reason = f"_{[row[value_attribute] for row in v if 'ПроблемаПричина' in row][0]}"
                problem_date = f"_{[row[value_attribute] for row in v if 'ПроблемаДатаРешения' in row][0]}"
                if problem_reason == "_None":
                    problem_reason = ""
                if problem_date == "_None":
                    problem_date = ""
                content = (
                    f"{[row[value_attribute] for row in v if 'ПроблемаНаименование' in row][0]}"
                    f"{problem_reason}{problem_date}"
                )
                project_code = [
                    row[value_attribute] for row in v if "ПроектПроектныйКод" in row
                ][0]
                operation_id = [
                    row[value_attribute] for row in v if "ОперацияИдентификатор" in row
                ][0]
                source_url = f"{project_code}_{operation_id}"
                primavera_pk = [
                    row[value_attribute]
                    for row in v
                    if "УникальныйИдентификатор" in row
                ][0]
                invest_project_id = invest_project_ids_project_codes.get(project_code)
                primavera_news_objs.append(
                    OperNewsDTO(
                        primavera_pk=primavera_pk,
                        source=OperNewsSourceEnum.PRIMAVERA,
                        is_critical=is_critical,
                        created_at=created_at,
                        title=title,
                        content=content,
                        source_url=source_url,
                        invest_project_id=invest_project_id,
                    ),
                )

            if primavera_news_objs:
                uow.oper_news.bulk_create_oper_news(primavera_news_objs)
