from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from schemas.temp.opex import AdditionalOpexDTO

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}

INVEST_PROJECT_NAMES = {
    "Аянский (Западный) УН": "Развитие Аянского (Западного) УН",
    "Аянский УН": "Развитие Аянского УН",
    "Большетирский УН": "Развитие Большетирского УН",
    "Верхнетирский УН": "Развитие Верхнетирского УН",
    "Даниловский УН": "Развитие Даниловского УН",
    "Западно-Ярактинский УН": "Развитие Западно-Ярактинского УН",
    "Марковский УН": "Развитие Марковского УН",
    "Мирнинский УН": "Развитие Мирнинского УН",
    "Ярактинский УН": "Развитие Ярактинского УН",
    "Ярактинское месторождение УН": "Развитие Ярактинского месторождения УН",
    "Токминский УН": "Развитие Токминского УН",
    "Кийский УН": "Развитие Кийского УН",
    "Иктехский УН": "Развитие Иктехского УН",
    "Верхненепский УН": "Развитие Верхненепского УН",
    "Западно-Аянский УН": "Развитие Западно-Аянского УН",
}


@dataclass
class UploadAdditionalOpexFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        investment_project_name = df.columns[1]
        with self.uow_manager as uow:
            converted_investment_project_name = INVEST_PROJECT_NAMES.get(
                investment_project_name, None
            )
            investment_project = uow.invest_projects.get_by_name(
                converted_investment_project_name
            )
            investment_project_id = investment_project.id

        df = df.rename(
            columns={
                df.columns[0]: "category",
                df.columns[1]: "value_sum",
                df.columns[2]: "value_base",
                df.columns[3]: "value_0",
                df.columns[4]: "value_1",
                df.columns[5]: "value_back",
                df.columns[6]: "comment",
            }
        )
        numeric_cols = ["value_sum", "value_base", "value_0", "value_1", "value_back"]
        df[numeric_cols] = df[numeric_cols].apply(
            lambda x: pd.to_numeric(x, errors="coerce").round(2)
        )
        rows = list(df.to_dict(orient="records"))[1:]
        pydantic_objs = []

        for row in rows:
            pydantic_objs.append(
                AdditionalOpexDTO(
                    investment_project_id=investment_project_id,
                    category=row["category"],
                    value_sum=row["value_sum"],
                    value_base=row["value_base"],
                    value_0=row["value_0"],
                    value_1=row["value_1"],
                    value_back=row["value_back"],
                    comment=row["comment"],
                )
            )
        with self.uow_manager as uow:
            uow.opex.delete_additional_opex_by_investment_project(investment_project_id)
            uow.opex.additional_opex_bulk_create(pydantic_objs)
