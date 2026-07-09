from dataclasses import dataclass

from fastapi import UploadFile
from loguru import logger
from transitions import MachineError

from database.unit_of_work import SyncUnitOfWorkManager
from enums.checklist_state import ChecklistState
from exceptions.api import ChecklistNotFound
from exceptions.api import FileUploadFailed
from exceptions.api import GateHistoryDataError
from exceptions.api import InvalidFileType
from exceptions.api import ProjectNotFound
from schemas.projects.gate_history import CloseGateResponse
from schemas.projects.gate_history import GateHistoryCreate
from schemas.users.user import AuthUser
from state_machines.project_gate import ProjectGateStateMachine
from state_machines.project_gate import sync_get_grade_calc_checklists
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file
from utils.file_path import get_checkpoint_file_path


ALLOWED_EXTENSIONS = {".xlsx", ".xls", ".docx", ".doc", ".pdf", ".zip"}


@dataclass
class CloseGateByUserUseCase:
    project_id: int
    file: UploadFile
    auth_user: AuthUser
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> CloseGateResponse:
        with self.uow_manager as uow:
            if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
                raise InvalidFileType

            project = uow.projects.get_by_id(self.project_id, with_checkpoints=True)
            if project is None:
                raise ProjectNotFound

            checklists = uow.checklists.get_all(
                gate=project.gate,
                state=ChecklistState.ACTIVE,
                with_checkpoints=True,
            )

            if len(checklists) != 1:
                raise ChecklistNotFound

            active_checklist = checklists[0]

            if not active_checklist.checkpoints:
                raise ChecklistNotFound

            file_path = get_checkpoint_file_path(self.project_id, self.file.filename)

            sync_save_file(file_path, self.file.file)

            if not sync_path_exists(file_path):
                raise FileUploadFailed

            gate_history = GateHistoryCreate(
                project=project,
                project_id=project.id,
                checklist=active_checklist,
                checklist_id=active_checklist.id,
                gate=project.gate,
                file_path=file_path,
                file_name=self.file.filename,
                created_by=self.auth_user,
                is_auto_mode=False,
            )

            project_gate_state_machine = ProjectGateStateMachine(
                project=project,
                active_checklist=active_checklist,
                previos_checklist=active_checklist,
                gate_history=gate_history,
                grade_calc_checklists=sync_get_grade_calc_checklists(uow, project),
            )

            try:
                commands = project_gate_state_machine.advance_to_next_gate()
            except MachineError as exc:
                raise GateHistoryDataError(str(exc))
            else:
                for command in commands:
                    command.execute(uow=uow)

            logger.info(
                "Move project to next gate: user={}, file_path={}, project_id={}, checklist_id={}",
                self.auth_user,
                file_path,
                self.project_id,
                active_checklist.id,
            )

            return CloseGateResponse.model_validate(gate_history)
