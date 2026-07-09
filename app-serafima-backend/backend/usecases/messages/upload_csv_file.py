from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageDTO
from schemas.news.oper_news import OperNewsDTO


@dataclass
class UploadCSVFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        df = pd.read_excel(
            self.file.file,
        )

        df.drop(columns=["Unnamed: 0", "id"], inplace=True)
        rows = list(df.to_dict(orient="records"))
        messages_rows = []
        news_rows = []

        with self.uow_manager as uow:
            invest_project = uow.invest_projects.get_by_name(rows[0]["родитель"])
            invest_project_id = invest_project.id if invest_project else None
            operation_id = uow.operations.get_by_name(rows[0]["родитель"]).id

            for row in rows:
                messages_rows.append(
                    MessageDTO(
                        recipient="aleshina_td@irkutskoil.ru",
                        title=None,
                        message=row["text"],
                        operation_id=operation_id,
                        created_by=row["created_by_email"],
                        created_at=row["created_at"],
                        updated_at=row["created_at"],
                        file_name=None,
                        file_path=None,
                        is_urgent=True if row["type"] == "attention" else False,
                    )
                )
                news_rows.append(
                    OperNewsDTO(
                        primavera_pk=None,
                        source="serafima",
                        is_critical=False,
                        created_at=row["created_at"],
                        title="title",
                        content=row["text"],
                        source_url=str(invest_project_id),
                        invest_project_id=invest_project_id,
                    )
                )
            uow.messages.bulk_create(messages_rows)
            uow.news.bulk_create_oper_news(news_rows)
            return 200
