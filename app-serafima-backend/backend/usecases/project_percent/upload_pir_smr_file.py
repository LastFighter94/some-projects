from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from schemas.temp.project_percent import PirSmrDTO
from services.project_percent_parser import parce_pir_smr_solutions

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class UploadPirSmrFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        rows = parce_pir_smr_solutions(self.file.file)
        projects = [row["ПроектПроектныйКод"] for row in rows]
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
                    PirSmrDTO(
                        object_id=row["ПроектObjectId"],
                        project_code=row["ПроектПроектныйКод"],
                        name=row["Проект"],
                        mvz_object_id=row["МВЗObjectId"],
                        mvz=row["МВЗ"],
                        mvz_project_id=row["МВЗКод"],
                        plan_pir=row["План на дату ПИР"],
                        fact_pir=row["Факт на дату ПИР"],
                        plan_mto=row["План на дату МТО"],
                        fact_mto=row["Факт на дату МТО"],
                        plan_smr=row["План на дату СМР"],
                        fact_smr=row["Факт на дату СМР"],
                        investment_project_id=row["investment_project_id"],
                    )
                )
            uow.project_percent.insert_pir_smr(pydantic_objs)
