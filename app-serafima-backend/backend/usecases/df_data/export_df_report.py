import os
from dataclasses import dataclass
from datetime import datetime
from http import HTTPStatus
from io import BytesIO

import requests.auth

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import DFDataNotFound
from exceptions.api import FileUploadFailed
from models.df.df_data import DFDataModel
from models.df.df_data import DFType
from schemas.df.df_data import DFCatalogUpdate
from schemas.df.df_data import DFExcelFileResponse
from services.df.df_reports import ExportDF01
from services.df.df_reports import ExportDF02
from services.df.df_reports import ExportDF03
from services.df.df_reports import ExportDF04
from services.df.df_reports import ExportDF06
from services.df.df_reports import ExportDF07
from services.df.df_reports import ExportDF08
from settings import config


EXPORT_CLASS_MAPPER = {
    DFType.DF_01: ExportDF01,
    DFType.DF_02: ExportDF02,
    DFType.DF_03: ExportDF03,
    DFType.DF_04: ExportDF04,
    DFType.DF_06: ExportDF06,
    DFType.DF_07: ExportDF07,
    DFType.DF_08: ExportDF08,
}


@dataclass
class ExportDFReportUseCase:
    """Получение Excel-отчета про данные ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_data_id: int

    def _send_report_file_to_nextcloud(self, file_info: DFExcelFileResponse) -> bool:
        nextcloud_url = config.NEXTCLOUD_DF_EXCEL_REPORT_FOLDER
        nextcloud_login = config.CAMUNDA.LOGIN
        nextcloud_password = config.CAMUNDA.PASSWORD

        buffer = None
        with open(file_info.file_path, "rb") as f:
            buffer = BytesIO(f.read())

        r = requests.put(
            f"{nextcloud_url}/{file_info.file_name}",
            data=buffer,
            auth=requests.auth.HTTPBasicAuth(nextcloud_login, nextcloud_password),
            verify=False,
        )

        if r.status_code not in (HTTPStatus.CREATED, HTTPStatus.NO_CONTENT):
            raise FileUploadFailed

        return True

    def __call__(self) -> DFExcelFileResponse:
        with self.uow_manager as uow:
            obj = uow.df_data.get_catalog_by_id(self.df_data_id)
            row_df: DFDataModel = obj.row_df_data
            if not row_df:
                raise DFDataNotFound(obj)
            if row_df.df_type not in EXPORT_CLASS_MAPPER.keys():
                raise DFDataNotFound(row_df)

            result: DFExcelFileResponse = EXPORT_CLASS_MAPPER[
                obj.df_type
            ]().create_df_report(uow, obj)

        self._send_report_file_to_nextcloud(result)

        with self.uow_manager as uow:
            report_date = obj.fact_date if obj.fact_date else datetime.now()
            uow.df_data.update_catalog(
                obj.id, DFCatalogUpdate(report_date=report_date), need_result=False
            )
        return result


@dataclass
class GetDFReportFileUseCase:
    """Получение готового (от шедулера) Excel-отчета про данные ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_data_id: int

    def _load_report_file_from_nextcloud(self, file_name: str) -> DFExcelFileResponse:
        nextcloud_url = config.NEXTCLOUD_DF_EXCEL_REPORT_FOLDER
        nextcloud_login = config.CAMUNDA.LOGIN
        nextcloud_password = config.CAMUNDA.PASSWORD

        response = requests.get(
            url=f"{nextcloud_url}/{file_name}",
            auth=requests.auth.HTTPBasicAuth(nextcloud_login, nextcloud_password),
            verify=False,
        )

        if response.status_code != HTTPStatus.OK:
            raise FileUploadFailed(f"Не удалось загрузить файл: {file_name}")

        return self._save_file(response, file_name)

    def _save_file(self, response, file_name: str) -> DFExcelFileResponse:
        os.makedirs(config.DF_EXCEL_REPORT_FOLDER, exist_ok=True)
        path_to_save = os.path.join(config.DF_EXCEL_REPORT_FOLDER, file_name)

        with open(path_to_save, "wb") as file:
            file.write(response.content)

        return DFExcelFileResponse(
            file_path=path_to_save,
            file_name=file_name,
        )

    def __call__(self) -> DFExcelFileResponse:
        with self.uow_manager as uow:
            df_data = uow.df_data.get_catalog_by_id(self.df_data_id)
            row_df: DFDataModel = df_data.row_df_data
            if not row_df:
                raise DFDataNotFound(df_data)
            if row_df.df_type not in EXPORT_CLASS_MAPPER.keys():
                raise DFDataNotFound(row_df)

            file_name = f"df_report_{df_data.id}.xlsx"
            if df_data.row_df_data and df_data.row_df_data.df_plan_info:
                file_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.start_period}_{df_data.row_df_data.plan_type}.xlsx"

            return self._load_report_file_from_nextcloud(file_name)
