from dataclasses import dataclass

import pandas as pd
from fastapi import status
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from exceptions.api import InvestProjectNotFound

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}

# Описание диапазонов для чтения данных
PROJECT_CELL = (0, 0)  # A1
PLAN_MONITORING_CELL = (1, 0)  # A2 - Версия плана (мониторинг)
FACT_MONITORING_CELL = (12, 0)  # A13 - Версия факта (мониторинг)
PLAN_MONTHS_ROW = 4  # Строка с месяцами плана (B5-M5)
FACT_MONTHS_ROW = 15  # Строка с месяцами факта (B16-M16)
PLAN_CATEGORIES_ROW = slice(5, 9)  # Строки с категориями плана (A6-A9)
FACT_CATEGORIES_ROW = slice(16, 20)  # Строки с категориями факта (A17-A20)
PLAN_VALUES_ROW = slice(5, 9)  # Строки с значениями плана (B6-M9)
FACT_VALUES_ROW = slice(16, 20)  # Строки с значениями факта (B17-M20)
VALUE_COLUMNS = slice(1, 13)  # Колонки для значений (B-M)

CATEGORIES = ["Добыча (сырье)", "Воздействие на пласт", "Подготовка", "Перекачка"]

PROJECT_MAPPING = {
    "Западно-Ярактинский УН": "Развитие Западно-Ярактинского УН",
    "Ярактинский УН": "Развитие Ярактинского УН",
    "Аянский УН": "Развитие Аянского УН",
    "Токминский УН": "Развитие Токминского УН",
    "Марковский УН": "Развитие Марковского УН",
    "Мирнинский УН": "Развитие Мирнинского УН",
    "Большетирский УН": "Развитие Большетирского УН",
    "Верхнетирский УН": "Развитие Верхнетирского УН",
    "Кийский УН": "Развитие Кийского УН",
    "Даниловский УН": "Развитие Даниловского УН",
    "Иктехский УН": "Развитие Иктехского УН",
    "Верхненепский УН": "Развитие Верхненепского УН",
    "Западно Аянский УН": "Развитие Западно-Аянского УН",
    "Аянский (Западный) УН": "Развитие Аянского (Западного) УН",
}


@dataclass
class UploadOpexFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        df = pd.read_excel(self.file.file, sheet_name=0, header=None)

        opex_data = []

        # Извлечение проекта из ячейки A1
        invest_project_name_from_file = df.iloc[PROJECT_CELL]
        invest_project_name = PROJECT_MAPPING.get(invest_project_name_from_file)

        with self.uow_manager as uow:
            invest_project_model = uow.invest_projects.get_by_name(invest_project_name)
            if invest_project_model is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект '{invest_project_name_from_file}' не найден в базе данных",
                    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                )

            # Извлечение мониторинга плана и факта
            monitoring_plan = df.iloc[PLAN_MONITORING_CELL]
            monitoring_fact = df.iloc[FACT_MONITORING_CELL]
            monitoring_plan = uow.monitoring_catalog.get_by_name(monitoring_plan)
            monitoring_fact = uow.monitoring_catalog.get_by_name(monitoring_fact)

        # Извлечение месяцев плана и факта
        months_plan = df.iloc[PLAN_MONTHS_ROW, VALUE_COLUMNS].values.flatten().tolist()
        months_fact = df.iloc[FACT_MONTHS_ROW, VALUE_COLUMNS].values.flatten().tolist()

        # Извлечение значений плана и факта
        values_plan = df.iloc[PLAN_VALUES_ROW, VALUE_COLUMNS].values
        values_fact = df.iloc[FACT_VALUES_ROW, VALUE_COLUMNS].values

        # Обработка данных плана
        for i, category in enumerate(CATEGORIES):
            for j, month in enumerate(months_plan):
                opex_data.append(
                    {
                        "investment_project_id": invest_project_model.id,
                        "monitoring_id": monitoring_plan.id,
                        "category": category,
                        "month": month,
                        "value": round(values_plan[i][j], 2),
                    }
                )

        # Обработка данных факта
        for i, category in enumerate(CATEGORIES):
            for j, month in enumerate(months_fact):
                opex_data.append(
                    {
                        "investment_project_id": invest_project_model.id,
                        "monitoring_id": monitoring_fact.id,
                        "category": category,
                        "month": month,
                        "value": round(values_fact[i][j], 2),
                    }
                )

        with self.uow_manager as uow:
            uow.opex.bulk_create(opex_data)
