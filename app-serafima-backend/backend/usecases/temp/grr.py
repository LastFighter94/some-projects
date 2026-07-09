from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from schemas.temp.grr import GRRFromFileResponse
from schemas.temp.grr import GRRListResponse
from schemas.temp.grr import GRRResponse
from schemas.users.user import AuthUser
from services.temp.grr_parser import ImportGRRDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class GetGRRListUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int | None = None
    monitoring_name: str | None = None

    def __call__(self) -> GRRListResponse:
        with self.uow_manager as uow:
            investment_project = None
            monitoring = None
            if self.investment_project_id:
                investment_project = uow.invest_projects.get_by_id(
                    self.investment_project_id, raise_exc=True
                )
            if self.monitoring_name:
                monitoring = uow.monitoring_catalog.get_by_name(
                    self.monitoring_name, need_exception=True
                )
            model_objs = uow.grr_data.get_all_grr(
                investment_project_id=investment_project.id
                if investment_project
                else None,
                monitoring_id=monitoring.id if monitoring else None,
            )
            pydantic_objs = [GRRResponse.model_validate(obj) for obj in model_objs]
            return GRRListResponse(data=pydantic_objs)


@dataclass
class LoadGRRDataFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    monitoring_name: str
    auth_user: AuthUser | None

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse_grr.xlsx"

        sync_save_file(file_path, self.file.file)

        if not (sync_path_exists(file_path)):
            raise FileUploadFailed

        return file_path

    def _parse_grr_xlsx_file(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        monitoring_name: str,
        created_by: AuthUser,
    ) -> GRRFromFileResponse:
        return ImportGRRDataFromExcel().parse_data(
            uow_manager,
            from_file,
            monitoring_name,
            created_by,
        )

    def __call__(self) -> GRRFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_grr_xlsx_file(
            self.uow_manager,
            xlsx_file_path,
            self.monitoring_name,
            created_by=self.auth_user,
        )
