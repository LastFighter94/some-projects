from dataclasses import dataclass

import pandas as pd
from fastapi import UploadFile
from loguru import logger
from sqlalchemy.exc import IntegrityError
from sqlalchemy.exc import OperationalError
from transitions import MachineError

from database.unit_of_work import SyncUnitOfWorkManager
from enums.project_type import ProjectType
from exceptions.api import FileAlreadyUploaded
from exceptions.api import FileReadError
from exceptions.api import FileUploadFailed
from exceptions.api import InternalServerError
from exceptions.api import InvalidFileType
from exceptions.api import InvestProjectNotFound
from exceptions.api import MissingRequiredFields
from exceptions.api import ProjectNotFound
from schemas.un_passport import UploadUNPassportResponse
from state_machines.project_gate import ProjectGateStateMachine
from utils.file_crud import delete_file
from utils.file_crud import sync_save_file
from utils.file_hash import hash_temp_file
from utils.file_path import get_un_passport_path


WELL_PAD_TERM = "Обустройство КП нефть"
OIL_GAS_PIPELINE_TERM = "Система нефтегазосборных трубопроводов (НСК)"
STORAGE_PARK_TERM = "Комплексы сбора, хранения и отгрузки углеводородов (нефть). РП"

OKV_SECTION_FIELD = "Раздел ОКВ"
OKV_CODE_FIELD = "Код ОКВ"
KP_FIELD = "КП"

UN_PASSPORT_REQUIRED_FIELDS = {
    OKV_SECTION_FIELD,
    OKV_CODE_FIELD,
    KP_FIELD,
}


@dataclass
class UploadPassportUnUseCase:
    investment_project_id: int
    uow_manager: SyncUnitOfWorkManager
    file: UploadFile

    def __call__(self) -> UploadUNPassportResponse:
        with self.uow_manager as uow:
            invest_project = uow.invest_projects.get_by_id(self.investment_project_id)

            if invest_project is None:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект c идентификатором {self.investment_project_id} не найден в базе данных"
                )

            if not self.file.filename.endswith((".xlsx", ".xls")):
                raise InvalidFileType

            md5_hash = hash_temp_file(self.file.file)

            un_passport = uow.un_passports.get_by_hash(
                invest_project_id=self.investment_project_id, hash=md5_hash
            )
            if un_passport is not None:
                raise FileAlreadyUploaded

            try:
                df = pd.read_excel(self.file.file)
            except pd.errors.ParserError as exc:
                raise FileReadError from exc

            if missing_fields := UN_PASSPORT_REQUIRED_FIELDS - set(df.columns):
                raise MissingRequiredFields(", ".join(missing_fields))

            mvz_codes_on_type = self._get_mvz_codes_from_data_frame(df)

            projects = uow.projects.get_all(
                invest_project_id=self.investment_project_id,
                mvz_codes=mvz_codes_on_type.keys(),
            )

            if not projects:
                raise ProjectNotFound

            file_path = get_un_passport_path(
                self.investment_project_id, self.file.filename
            )

            created_un_passport = uow.un_passports.create(
                file_path=file_path,
                file_name=self.file.filename,
                file_hash=md5_hash,
                investment_project_id=self.investment_project_id,
            )

            all_commands = []

            for project in projects:
                project.type = mvz_codes_on_type.get(project.mvz_code, project.type)

                project_gate_state_machine = ProjectGateStateMachine(
                    project=project, un_passport_file_id=created_un_passport.id
                )
                try:
                    commands = project_gate_state_machine.advance_to_next_gate()
                except MachineError:
                    continue
                else:
                    all_commands.extend(commands)

            for command in all_commands:
                command.execute(uow=uow)

            try:
                sync_save_file(file_path, self.file.file)
            except PermissionError:
                raise FileUploadFailed

            try:
                uow.commit()
            except (IntegrityError, OperationalError) as exc:
                uow.rollback()
                delete_file(file_path)
                raise InternalServerError from exc

            logger.info(f"Upload file {created_un_passport.file_path}")
            return UploadUNPassportResponse(
                file_url=f"/api/{created_un_passport.file_path}"
            )

    def _get_mvz_codes_from_data_frame(self, df: pd.DataFrame) -> dict:
        result = {}

        well_pads = df[
            (df[OKV_SECTION_FIELD] == WELL_PAD_TERM) & (df[KP_FIELD].notna())
        ][OKV_CODE_FIELD].tolist()
        result.update(dict.fromkeys(well_pads, ProjectType.WELL_PAD))

        pipelines = df[
            (df[OKV_SECTION_FIELD] == OIL_GAS_PIPELINE_TERM) & (df[KP_FIELD].notna())
        ][OKV_CODE_FIELD].tolist()
        result.update(dict.fromkeys(pipelines, ProjectType.OIL_GAS_PIPELINE))

        storage_parks = df[(df[OKV_SECTION_FIELD] == STORAGE_PARK_TERM)][
            OKV_CODE_FIELD
        ].tolist()
        result.update(dict.fromkeys(storage_parks, ProjectType.STORAGE_PARK))

        return result
