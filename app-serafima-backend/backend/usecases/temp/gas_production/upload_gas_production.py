from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileTemplateError
from exceptions.api import InvalidFileType
from exceptions.api import InvestProjectNotFound
from schemas.temp.gas_production import GasProductionDTO

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}
EXPECTED_TEMPLATE_COLUMNS = ["Категория", "Значение", "Комментарий"]


@dataclass
class UploadGasProductionUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        source_investment_project = df.columns[0]
        monitoring_version = df.columns[1]
        df.columns = df.iloc[0]
        df = df[1:]
        if not all(col in df.columns for col in EXPECTED_TEMPLATE_COLUMNS):
            raise FileTemplateError
        df.columns = ["category", "value", "comment"]

        with self.uow_manager as uow:
            monitoring = uow.monitoring_catalog.get_by_name(monitoring_version)
            investment_project = uow.invest_projects.get_by_name(
                source_investment_project
            )
            if not investment_project:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект {source_investment_project} не найден в базе данных"
                )
            investment_project_id = investment_project.id

        rows = list(df.to_dict(orient="records"))
        pydantic_objs = []

        for row in rows:
            pydantic_objs.append(
                GasProductionDTO(
                    investment_project_id=investment_project_id,
                    monitoring_id=monitoring.id,
                    category=row["category"],
                    value=row["value"],
                    comment=row["comment"],
                )
            )

        with self.uow_manager as uow:
            uow.gas_production.bulk_create_gas_production(pydantic_objs)
