from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from schemas.temp.npv_plan_forecast import NPVPlanForecastFromFileResponse
from schemas.temp.npv_plan_forecast import NPVPlanForecastListResponse
from schemas.temp.npv_plan_forecast import NPVPlanForecastResponse
from schemas.users.user import AuthUser
from services.temp.npv_graph_passport_parser import ImportTempDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class GetNPVPlanForecastListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> NPVPlanForecastListResponse:
        with self.uow_manager as uow:
            model_objs = uow.npv_data.get_all_npv_plan_forecast()
            pydantic_objs = [
                NPVPlanForecastResponse(
                    created_at=obj.updated_at,
                    year=obj.year,
                    product_type=obj.product,
                    npv_approv=obj.npv_approv,
                    npv_accum=obj.npv_accum,
                    npv_approv_burn=obj.npv_approv_burn,
                    npv_approv_accum_burn=obj.npv_approv_accum_burn,
                    npv_forecast=obj.npv_forecast,
                    npv_accum_forecast=obj.npv_accum_forecast,
                    npv_forecast_burn=obj.npv_forecast_burn,
                    npv_accum_forecast_burn=obj.npv_accum_forecast_burn,
                    investment_project=obj.investment_project,
                    id=obj.id,
                )
                for obj in model_objs
            ]
            return NPVPlanForecastListResponse(npv_data=pydantic_objs)


@dataclass
class GetNPVPlanForecastByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    npv_id: int

    def __call__(self) -> NPVPlanForecastResponse:
        with self.uow_manager as uow:
            obj = uow.npv_data.get_npv_plan_forecast_by_id(self.npv_id)
            npv_response = NPVPlanForecastResponse(
                created_at=obj.updated_at,
                year=obj.year,
                product_type=obj.product,
                npv_approv=obj.npv_approv,
                npv_accum=obj.npv_accum,
                npv_approv_burn=obj.npv_approv_burn,
                npv_approv_accum_burn=obj.npv_approv_accum_burn,
                npv_forecast=obj.npv_forecast,
                npv_accum_forecast=obj.npv_accum_forecast,
                npv_forecast_burn=obj.npv_forecast_burn,
                npv_accum_forecast_burn=obj.npv_accum_forecast_burn,
                investment_project=obj.investment_project,
                id=obj.id,
            )
            return npv_response


@dataclass
class LoadNPVPrognoseFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    auth_user: AuthUser

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse_npv.xlsx"

        sync_save_file(file_path, self.file.file)

        if not (sync_path_exists(file_path)):
            raise FileUploadFailed

        return file_path

    def _parse_npv_xlsx_file(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
    ) -> NPVPlanForecastFromFileResponse:
        return ImportTempDataFromExcel().parse_data_npv(uow_manager, from_file)

    def __call__(self) -> NPVPlanForecastFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_npv_xlsx_file(
            self.uow_manager,
            xlsx_file_path,
        )
