from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from schemas.temp.parser_data import NPVFCFFromFileResponse
from schemas.users.user import AuthUser
from services.temp.npv_graph_passport_parser import ImportTempDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class LoadNPVFCFFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    auth_user: AuthUser | None
    monitoring_version: str | None

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse_npvfcf.xlsx"

        sync_save_file(file_path, self.file.file)

        if not sync_path_exists(file_path):
            raise FileUploadFailed

        return file_path

    def _parse_xlsx_file(
        self, uow_manager: SyncUnitOfWorkManager, from_file: str
    ) -> NPVFCFFromFileResponse:
        (
            monitoring_id,
            invest_project_id,
            sheet_name,
            user_id,
        ) = self._get_static_data()
        return ImportTempDataFromExcel().parse_data_npv_fcf(
            uow_manager,
            from_file,
            monitoring_id,
            invest_project_id,
            user_id,
            sheet_name,
        )

    def _get_static_data(
        self,
    ) -> tuple:
        df = pd.read_excel(self.file.file, sheet_name=0)
        invest_project = df.columns[0]
        monitoring_version = (
            self.monitoring_version if self.monitoring_version else df.columns[1]
        )
        sheet_name = df.columns[2]
        if sheet_name.startswith("Unnamed:"):
            sheet_name = None
        with self.uow_manager as uow:
            monitoring = uow.monitoring_catalog.get_by_name(monitoring_version)
            invest_project = uow.invest_projects.get_by_name(invest_project)
            user = uow.users.get_by_work_email(self.auth_user.work_email)
        return monitoring.id, invest_project.id, sheet_name, user.id

    def parse_npv_new(self) -> NPVFCFFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_xlsx_file(self.uow_manager, xlsx_file_path)
