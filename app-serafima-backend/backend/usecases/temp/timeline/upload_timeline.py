import re
from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from exceptions.api import ParsingError
from schemas.temp.timeline import TimelineDTO

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class UploadTimelineUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    monitoring_version: str | None

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        source_investment_project = df.columns[0]
        monitoring_fullname = (
            self.monitoring_version if self.monitoring_version else df.columns[1]
        )

        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_name(
                source_investment_project
            )
            monitoring = uow.monitoring_catalog.get_by_name(monitoring_fullname)
            investment_project_id = investment_project.id
            monitoring_id = monitoring.id
        df.columns = ["date", "value_short", "value_long"]

        rows = list(df.to_dict(orient="records"))
        pydantic_objs = []

        row_count = 1
        for row in rows:
            row_count += 1
            try:
                pydantic_objs.append(
                    TimelineDTO(
                        investment_project_id=investment_project_id,
                        monitoring_id=monitoring_id,
                        date=row["date"],
                        value_long=row["value_long"],
                        value_short=row["value_short"],
                    )
                )
            except Exception as e:
                error = re.search(r"(input_value='.*?)'", str(e)).group(1)
                raise ParsingError(f"Ошибка при парсинге строки: {row_count}: {error}")
        with self.uow_manager as uow:
            uow.timeline.delete_by_investment_project_id(
                investment_project_id, monitoring_id
            )
            uow.timeline.bulk_create_timeline(pydantic_objs)
