from dataclasses import dataclass
from datetime import datetime

import pandas as pd
from fastapi import UploadFile

from database.unit_of_work import SyncUnitOfWorkManager
from enums.oil_stock import OilStockCategoryEnum
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from exceptions.api import UserNotFound
from schemas.temp.oil_stock_movement import OilStockMovementFromFileResponse
from schemas.temp.oil_stock_movement import OilStockMovementInfo
from schemas.temp.oil_stock_movement import OilStockMovementListResponse
from schemas.temp.oil_stock_movement import OilStockMovementResponse
from schemas.users.user import AuthUser
from schemas.users.user import UserShortResponse
from services.temp.osm_parser import ImportOSMDataFromExcel
from settings import config
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file


ALLOWED_EXTENSION = "xlsx"


@dataclass
class GetOilStockMovementListUseCase:
    uow_manager: SyncUnitOfWorkManager
    category: str
    investment_project_id: int | None
    order: str = "asc"
    start_date: str | None = None
    end_date: str | None = None

    def __call__(self) -> OilStockMovementListResponse:
        with self.uow_manager as uow:
            start_date = None
            end_date = None
            if self.start_date and self.end_date:
                start_date = datetime.strptime(
                    f"01-{self.start_date}", "%d-%m-%Y"
                ).date()
                end_date = datetime.strptime(f"01-{self.end_date}", "%d-%m-%Y").date()
            model_objs = uow.osm_data.get_all(
                start_date,
                end_date,
                self.order,
                self.category,
                self.investment_project_id,
            )
            if model_objs:
                created_at = model_objs[0].created_at if model_objs else None
                user_id = model_objs[0].user_id if model_objs else None
                try:
                    updated_by = uow.users.get_by_id(user_id)
                    updated_by = UserShortResponse(
                        id=updated_by.id, full_name=updated_by.full_name
                    )
                except UserNotFound:
                    updated_by = UserShortResponse(id=None, full_name="Администратор")
            else:
                updated_by = None
                created_at = None
            pydantic_objs = [
                OilStockMovementResponse(
                    created_at=obj.created_at,
                    date=obj.action_date,
                    product_type=obj.data_type,
                    p1=obj.p1,
                    p2=obj.p2,
                    p3=obj.p3,
                    p4=obj.p4,
                    total=obj.summ,
                    id=obj.id,
                    investment_project=obj.investment_project,
                    category=obj.category,
                )
                for obj in model_objs
            ]
            return OilStockMovementListResponse(
                osm_data=pydantic_objs,
                info=OilStockMovementInfo(created_at=created_at, updated_by=updated_by),
            )


@dataclass
class GetOilStockMovementByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    osm_id: int

    def __call__(self) -> OilStockMovementResponse:
        with self.uow_manager as uow:
            obj = uow.osm_data.get_by_id(self.osm_id)
            osm_response = OilStockMovementResponse(
                created_at=obj.created_at,
                date=obj.action_date,
                product_type=obj.data_type,
                p1=obj.p1,
                p2=obj.p2,
                p3=obj.p3,
                p4=obj.p4,
                total=obj.summ,
                investment_project=obj.investment_project,
                id=obj.id,
                category=obj.category,
            )
            return osm_response


@dataclass
class LoadOSMDataFromFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile
    auth_user: AuthUser

    def _save_file_to_storage(self, file: UploadFile) -> str:
        if not file.filename.endswith(ALLOWED_EXTENSION):
            raise InvalidFileType

        file_path = f"{config.EXCEL_REPORT_FOLDER}/to_parse.xlsx"

        sync_save_file(file_path, self.file.file)

        if not (sync_path_exists(file_path)):
            raise FileUploadFailed

        return file_path

    def _parse_osm_xlsx_file(
        self, uow_manager: SyncUnitOfWorkManager, from_file: str
    ) -> OilStockMovementFromFileResponse:
        _category = self._get_category()
        with self.uow_manager as uow:
            user_id = uow.users.get_by_work_email(self.auth_user.work_email).id
        return ImportOSMDataFromExcel().parse_data(
            uow_manager, from_file, _category, user_id
        )

    def _get_category(self):
        df = pd.read_excel(self.file.file)
        _category = df.columns[2]
        match _category:
            case "Нефть":
                return OilStockCategoryEnum.OIL
            case "ПНГ":
                return OilStockCategoryEnum.RG
            case "ГГШ":
                return OilStockCategoryEnum.GG

    def __call__(self) -> OilStockMovementFromFileResponse:
        xlsx_file_path = self._save_file_to_storage(self.file)
        return self._parse_osm_xlsx_file(self.uow_manager, xlsx_file_path)
