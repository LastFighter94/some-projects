from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileTemplateError
from exceptions.api import InvalidFileType
from schemas.temp.land_allotment import LandAllotmentDTO

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}
EXPECTED_COLUMNS = [
    "Статус",
    "Организация",
    "Наименование",
    "Код МВЗ",
    "Номер и дата  договора аренды",
    "Инвестпроект",
]


@dataclass
class UploadLandAllotmentUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        df["Инвестпроект"] = df["Инвестпроект"].astype(str)
        df["Инвестпроект"] = df["Инвестпроект"].apply(
            lambda x: ".".join(x.split(".")[:-2]) + "."
        )
        if not all(col in df.columns for col in EXPECTED_COLUMNS):
            raise FileTemplateError

        df = df.drop_duplicates()

        project_codes = df["Инвестпроект"].unique().tolist()

        with self.uow_manager as uow:
            investment_project_ids = (
                uow.projects.get_invest_project_ids_by_project_codes(project_codes)
            )
            investment_project_ids_project_codes = {
                invest_proj[1]: (invest_proj[0], invest_proj[1])
                for invest_proj in investment_project_ids
            }
        rows = list(df.to_dict(orient="records"))
        pydantic_objs = []

        for row in rows:
            investment_project_id = investment_project_ids_project_codes.get(
                row["Инвестпроект"]
            )
            if investment_project_id:
                investment_project_id = investment_project_id[0]
            pydantic_objs.append(
                LandAllotmentDTO(
                    investment_project_id=investment_project_id,
                    status=row["Статус"],
                    organization=row["Организация"],
                    operation_name=row["Наименование"],
                    mvz_code=row["Код МВЗ"],
                    rental_agreement=row["Номер и дата  договора аренды"],
                )
            )
        with self.uow_manager as uow:
            uow.land_allotment.bulk_create_allotment(pydantic_objs)
