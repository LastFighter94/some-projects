from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileTemplateError
from exceptions.api import InvalidFileType
from exceptions.api import InvestProjectNotFound
from schemas.temp.npv_factor import NPVFactorDTO
from schemas.users.user import AuthUser

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}
EXPECTED_COLUMNS = [
    "Продукт",
    "NPV утв",
    "NPV прогноз",
    "Компоненты",
    "CAPEX инфра",
    "OPEX без Тионола",
    "Рост Тионола (отмена завода)",
    "CAPEX бурение",
    "НДД",
    "НДПИ",
    "Макропараметры",
    "Добыча",
    "Прочее",
    "NPV утв со Сжиганием",
]


@dataclass
class UploadNPVFactorUseCase:
    uow_manager: SyncUnitOfWorkManager
    user: AuthUser
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        source_investment_project = df.columns[0]
        monitoring_version = df.columns[1]

        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_name(
                source_investment_project
            )
            if not investment_project:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект {source_investment_project} не найден в базе данных"
                )
            investment_project_id = investment_project.id
        df.columns = df.iloc[1]
        df = df[1:]

        if not all(col in df.columns for col in EXPECTED_COLUMNS):
            raise FileTemplateError

        numeric_cols = [i for i in df.columns if i != "Продукт"]
        df[numeric_cols] = df[numeric_cols].apply(
            lambda x: pd.to_numeric(x, errors="coerce").round(2)
        )
        rows = list(df.to_dict(orient="records"))[1:]
        pydantic_objs = []

        for row in rows:
            pydantic_objs.append(
                NPVFactorDTO(
                    investment_project_id=investment_project_id,
                    monitoring_version=monitoring_version,
                    product=row["Продукт"],
                    npv_approve=row["NPV утв"],
                    npv_predict=row["NPV прогноз"],
                    components=row["Компоненты"],
                    capex_infra=row["CAPEX инфра"],
                    opex_thionol=row["OPEX без Тионола"],
                    thionol_growth=row["Рост Тионола (отмена завода)"],
                    capex_drilling=row["CAPEX бурение"],
                    ndd=row["НДД"],
                    ndpi=row["НДПИ"],
                    macro_params=row["Макропараметры"],
                    extraction=row["Добыча"],
                    other=row["Прочее"],
                    npv_approve_burn=row["NPV утв со Сжиганием"],
                )
            )
        with self.uow_manager as uow:
            uow.npv_factor.bulk_create_npv_factor(pydantic_objs)
