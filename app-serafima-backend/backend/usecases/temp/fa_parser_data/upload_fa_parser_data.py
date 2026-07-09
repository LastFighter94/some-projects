import re
from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from exceptions.api import InvestProjectNotFound
from exceptions.api import ParsingError
from schemas.temp.fa_parser_data import FAParserDataDTO
from schemas.users.user import AuthUser

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class UploadFAParserDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    user: AuthUser

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file)
        source_investment_project = df.columns[0]
        monitoring_fullname = df.columns[1]
        endpoint_code = df.columns[2]

        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_name(
                source_investment_project
            )
            if not investment_project:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект {source_investment_project} не найден в базе данных"
                )
            monitoring = uow.monitoring_catalog.get_by_name(monitoring_fullname)
            investment_project_id = investment_project.id
            monitoring_id = monitoring.id
            user_id = uow.users.get_by_work_email(self.user.work_email).id
        df = df[1:]
        df.columns = ["Категория", "Значение", "Комментарий", "Независимый параметр"]

        rows = list(df.to_dict(orient="records"))
        pydantic_objs = []

        row_count = 2
        prev_value = 0
        for row in rows:
            row_count += 1
            if row["Независимый параметр"].lower() == "да":
                start_value = 0
            elif row["Независимый параметр"].lower() == "нет":
                start_value = float(row["Значение"]) + prev_value
            else:
                raise ParsingError(
                    f"Независимый параметр в строке {row_count} должен быть 'Да' или 'Нет'"
                )
            try:
                pydantic_objs.append(
                    FAParserDataDTO(
                        endpoint_code=endpoint_code,
                        investment_project_id=investment_project_id,
                        monitoring_id=monitoring_id,
                        category=row["Категория"]
                        if isinstance(row["Категория"], str)
                        else None,
                        value=row["Значение"],
                        comment=row["Комментарий"]
                        if isinstance(row["Комментарий"], str)
                        else None,
                        updated_by_id=user_id,
                        start_value=start_value,
                    )
                )
            except Exception as e:
                if re.search(r"(input_value='.*?)'", str(e)):
                    error = re.search(r"(input_value='.*?)'", str(e)).group(1)
                    raise ParsingError(
                        f"Ошибка при парсинге строки: {row_count}: {error}"
                    )
            prev_value = float(row["Значение"])
        with self.uow_manager as uow:
            uow.fa_parser_data.bulk_create_fa_parser_data(pydantic_objs)
