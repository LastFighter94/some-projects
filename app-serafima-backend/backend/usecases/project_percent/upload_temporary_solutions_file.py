from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from schemas.temp.project_percent import TemporarySolutionsDTO
from services.project_percent_parser import parce_temporary_solutions

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class TemporarySolutionsFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        rows = parce_temporary_solutions(self.file.file)
        projects = [str(row["ПроектПроектныйКод"]) for row in rows]
        with self.uow_manager as uow:
            invest_projects_ids = uow.projects.get_invest_project_ids_by_project_codes(
                projects
            )
            invest_project_ids_project_codes = {
                invest_proj[1]: invest_proj[0] for invest_proj in invest_projects_ids
            }
            for row in rows:
                row["investment_project_id"] = invest_project_ids_project_codes.get(
                    row["ПроектПроектныйКод"]
                )

            pydantic_objs = []
            for row in rows:
                pydantic_objs.append(
                    TemporarySolutionsDTO(
                        project_code=row["ПроектПроектныйКод"],
                        name=row["ПроектНаименование"],
                        plan=row["План на дату"],
                        fact=row["Факт график"],
                        investment_project_id=row["investment_project_id"],
                    )
                )
            uow.project_percent.insert_temporary_solutions(pydantic_objs)
