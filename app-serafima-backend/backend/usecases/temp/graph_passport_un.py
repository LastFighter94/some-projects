from dataclasses import dataclass

from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from exceptions.api import MonitoringCatalogDataError
from exceptions.api import UserNotFound
from schemas.temp.parser_category import ParserCategoryResponse
from schemas.temp.parser_data import GraphPassportUnFromFileResponse
from schemas.temp.parser_data import ParserDataCapexInfoResponse
from schemas.temp.parser_data import ParserDataCapexStructureFullListResponse
from schemas.temp.parser_data import ParserDataCapexStructureResponse
from schemas.temp.parser_data import ParserDataFullListResponse
from schemas.temp.parser_data import ParserDataFullResponse
from schemas.temp.parser_data_type import ParserDataTypeResponse
from schemas.users.user import AuthUser
from schemas.users.user import UserShortResponse
from services.temp.get_closest_monitoring import (
    get_lower_monitoring_version,
)
from services.temp.npv_graph_passport_parser import ImportTempDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class GetValuesListUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int
    monitoring_version: str
    parser_type: str

    def get_values_base_mode(self) -> ParserDataFullListResponse:
        with self.uow_manager as uow:
            parser_type = uow.parser_data_type.get_data_type_by_name(self.parser_type)
            try:
                monitoring = uow.monitoring_catalog.get_by_name(self.monitoring_version)
                monitoring_id = monitoring.id
            except MonitoringCatalogDataError:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    invest_project_id=self.investment_project_id,
                    parser_type_id=parser_type.id,
                )
                monitoring_id = monitoring.id

            invest_project = uow.invest_projects.get_by_id(
                self.investment_project_id, raise_exc=True
            )
            model_objs = uow.parser_data.get_parser_data(
                monitoring_id,
                invest_project.id,
                parser_type.id,
            )
            if not model_objs and "ТМ" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    invest_project_id=self.investment_project_id,
                    parser_type_id=parser_type.id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )

            if not model_objs and "СД" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    parser_type_id=parser_type.id,
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )

            elif not model_objs and " М" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    parser_type_id=parser_type.id,
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )
                if not model_objs:
                    monitoring = sorted(
                        uow.monitoring_catalog.get_by_monitoring_cd(monitoring_cd="СД"),
                        key=lambda x: x.monitoring_year,
                        reverse=True,
                    )[0]
                    monitoring_id = monitoring.id
                    model_objs = uow.parser_data.get_parser_data(
                        monitoring_id,
                        invest_project.id,
                        parser_type.id,
                    )

            pydantic_objs = []
            for obj in model_objs:
                _type = ParserDataTypeResponse(
                    id=obj.parser_data_type.id,
                    data_type_name=obj.parser_data_type.data_type_name,
                )
                category = ParserCategoryResponse(
                    id=obj.parser_category.id,
                    category_name=obj.parser_category.category_name,
                )
                pydantic_objs.append(
                    ParserDataFullResponse(
                        id=obj.id,
                        investment_project=invest_project,
                        type=_type,
                        category=category,
                        monitoring=monitoring,
                        date=obj.date,
                        value=obj.value,
                        created_at=obj.created_at,
                    )
                )

            if model_objs:
                created_at = model_objs[0].created_at
                user_id = model_objs[0].updated_by_id if model_objs else None
                try:
                    updated_by = uow.users.get_by_id(user_id)
                    updated_by = UserShortResponse(
                        id=updated_by.id, full_name=updated_by.full_name
                    )
                except UserNotFound:
                    updated_by = UserShortResponse(id=None, full_name="Администратор")
            else:
                created_at = None
                updated_by = None
            return ParserDataFullListResponse(
                data=pydantic_objs,
                info=ParserDataCapexInfoResponse(
                    created_at=created_at, updated_by=updated_by
                ),
            )

    def get_values_capex_structure(self) -> ParserDataCapexStructureFullListResponse:
        pydantic_objs = []
        self.parser_type = "capex_structure"
        with self.uow_manager as uow:
            parser_type = uow.parser_data_type.get_data_type_by_name(self.parser_type)
            try:
                monitoring = uow.monitoring_catalog.get_by_name(self.monitoring_version)
                monitoring_id = monitoring.id
            except MonitoringCatalogDataError:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    invest_project_id=self.investment_project_id,
                    parser_type_id=parser_type.id,
                )
                monitoring_id = monitoring.id
            invest_project = uow.invest_projects.get_by_id(
                self.investment_project_id, raise_exc=True
            )
            model_objs = uow.parser_data.get_parser_data(
                monitoring_id,
                invest_project.id,
                parser_type.id,
            )

            if not model_objs and "ТМ" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    parser_type_id=parser_type.id,
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )

            if not model_objs and "СД" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    parser_type_id=parser_type.id,
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )

            elif not model_objs and " М" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="gpun",
                    parser_type_id=parser_type.id,
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                model_objs = uow.parser_data.get_parser_data(
                    monitoring_id,
                    invest_project.id,
                    parser_type.id,
                )
                if not model_objs:
                    monitoring = sorted(
                        uow.monitoring_catalog.get_by_monitoring_cd(monitoring_cd="СД"),
                        key=lambda x: x.monitoring_year,
                        reverse=True,
                    )[0]
                    monitoring_id = monitoring.id
                    model_objs = uow.parser_data.get_parser_data(
                        monitoring_id,
                        invest_project.id,
                        parser_type.id,
                    )
            start_value = 0
            end_value = 0
            records_count = len(model_objs)
            for i in range(0, records_count - 1):
                obj = model_objs[i]
                _type = ParserDataTypeResponse(
                    id=obj.parser_data_type.id,
                    data_type_name=obj.parser_data_type.data_type_name,
                )
                category = ParserCategoryResponse(
                    id=obj.parser_category.id,
                    category_name=obj.parser_category.category_name,
                )
                start_value = end_value
                end_value = start_value + obj.value
                pydantic_objs.append(
                    ParserDataCapexStructureResponse(
                        id=obj.id,
                        investment_project=invest_project,
                        type=_type,
                        category=category,
                        monitoring=monitoring,
                        date=obj.date,
                        value=obj.value,
                        created_at=obj.created_at,
                        start_value=start_value,
                        end_value=end_value,
                    )
                )
            if model_objs:
                obj = model_objs[-1]
                _type = ParserDataTypeResponse(
                    id=obj.parser_data_type.id,
                    data_type_name=obj.parser_data_type.data_type_name,
                )
                category = ParserCategoryResponse(
                    id=obj.parser_category.id,
                    category_name=obj.parser_category.category_name,
                )
                pydantic_objs.append(
                    ParserDataCapexStructureResponse(
                        id=obj.id,
                        investment_project=invest_project,
                        type=_type,
                        category=category,
                        monitoring=monitoring,
                        date=obj.date,
                        value=obj.value,
                        created_at=obj.created_at,
                        start_value=0,
                        end_value=obj.value,
                    )
                )
            if model_objs:
                created_at = model_objs[0].created_at
                user_id = model_objs[0].updated_by_id if model_objs else None
                try:
                    updated_by = uow.users.get_by_id(user_id)
                    updated_by = UserShortResponse(
                        id=updated_by.id, full_name=updated_by.full_name
                    )
                except UserNotFound:
                    updated_by = UserShortResponse(id=None, full_name="Администратор")
            else:
                created_at = None
                updated_by = None

            pydantic_objs.sort(
                key=lambda item: int(item.date) if item.date else 0, reverse=True
            )
            return ParserDataCapexStructureFullListResponse(
                data=pydantic_objs,
                info=ParserDataCapexInfoResponse(
                    created_at=created_at, updated_by=updated_by
                ),
            )


@dataclass
class LoadGraphPassportUNFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    auth_user: AuthUser
    investment_project_id: int | None
    monitoring_version: str | None

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse_gpun.xlsx"

        sync_save_file(file_path, self.file.file)

        if not sync_path_exists(file_path):
            raise FileUploadFailed

        return file_path

    def _parse_gpun_xlsx_file_new(
        self, uow_manager: SyncUnitOfWorkManager, from_file: str
    ) -> GraphPassportUnFromFileResponse:
        monitoring, invest_project = self._get_monitoring_and_invest_project()
        with self.uow_manager as uow:
            user_id = uow.users.get_by_work_email(self.auth_user.work_email).id
        return ImportTempDataFromExcel().parse_data_gpun_new(
            uow_manager, from_file, monitoring, invest_project, user_id
        )

    def _get_monitoring_and_invest_project(
        self,
    ) -> tuple:
        with self.uow_manager as uow:
            invest_project = uow.invest_projects.get_by_id(
                self.investment_project_id, raise_exc=True
            )
            monitoring = uow.monitoring_catalog.get_by_name(self.monitoring_version)

        return monitoring, invest_project

    def parse_gpun_new(self) -> GraphPassportUnFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_gpun_xlsx_file_new(self.uow_manager, xlsx_file_path)
