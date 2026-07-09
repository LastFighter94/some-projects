from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidFileType
from schemas.temp.project_percent import MTODataDTO
from schemas.temp.project_percent import MTODataListResponse
from schemas.temp.project_percent import MTODataResponse
from services.project_percent_parser import parce_mto_data

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class UploadMTODataFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self):
        if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
            raise InvalidFileType

        rows = parce_mto_data(self.file.file)
        projects = [str(row["проектпроектныйкод"]) for row in rows]
        with self.uow_manager as uow:
            invest_projects_ids = uow.projects.get_invest_project_ids_by_project_codes(
                projects
            )
            invest_project_ids_project_codes = {
                invest_proj[1]: invest_proj[0] for invest_proj in invest_projects_ids
            }
            for row in rows:
                row["investment_project_id"] = invest_project_ids_project_codes.get(
                    row["проектпроектныйкод"]
                )

            pydantic_objs = []
            nomenclatures = {}
            for row in rows:
                nomenclature_name = row["укрупненная номенклатурная группа"]
                if not (nomenclature_id := nomenclatures.get(nomenclature_name)):
                    nomenclature = uow.project_percent.get_or_create_nomenclature(
                        nomenclature_name
                    )
                    nomenclature_id = nomenclature.id
                    nomenclatures[nomenclature_name] = nomenclature_id
                pydantic_objs.append(
                    MTODataDTO(
                        project_cd=row["проектпроектныйкод"],
                        project_name=row["проект"],
                        mvz_object_id=row["мвзobjectid"],
                        mvz=row["мвз"],
                        mvz_cd=row["мвзкод"],
                        meausure_unit_cd=row["еи"],
                        percent_plan=row["% план на дату"] * 100,
                        percent_fact=row["% факт на дату"] * 100,
                        amount_plan=row["кол-во план на дату"],
                        amount_fact=row["кол-во факт на дату"],
                        amount_total=row["всего по проекту"],
                        investment_project_id=row["investment_project_id"],
                        nomenclature_id=nomenclature_id,
                    )
                )
            uow.project_percent.insert_mto_data(pydantic_objs)


@dataclass
class GetMTODataUseCase:
    uow_manager: SyncUnitOfWorkManager
    project_cd: str | None = None
    project_name: str | None = None
    investment_project_id: int | None = None

    def __call__(self):
        with self.uow_manager as uow:
            rows = uow.project_percent.get_all_mto_data(
                self.project_cd,
                self.project_name,
                self.investment_project_id,
            )
            pydantic_objs = []
            for row in rows:
                pydantic_objs.append(MTODataResponse.model_validate(row))
            return MTODataListResponse(mto_data=pydantic_objs)
