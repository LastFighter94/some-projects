from __future__ import annotations

from dataclasses import dataclass
from typing import TYPE_CHECKING

from fastapi import UploadFile
from loguru import logger
from transitions import MachineError

from database.unit_of_work import SyncUnitOfWork
from enums.checklist_state import ChecklistState
from exceptions.api import ChecklistNotFound
from exceptions.api import CheckpointNotFound
from exceptions.api import FileAlreadyUploaded
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from exceptions.api import ProjectNotFound
from schemas.projects.checkpoint import UploadCheckpointFileResponse
from state_machines.project_gate import ProjectGateStateMachine
from state_machines.project_gate import sync_get_grade_calc_checklists
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file
from utils.file_path import get_checkpoint_file_path

if TYPE_CHECKING:
    from schemas.users.user import AuthUser
    from models.projects.checklists import ChecklistModel
    from models.projects.projects import ProjectModel
    from database.unit_of_work import SyncUnitOfWorkManager


ALLOWED_EXTENSIONS = {".xlsx", ".xls", ".docx", ".doc", ".pdf", ".zip"}


@dataclass
class UploadCheckpointFileUseCase:
    project_id: int
    checkpoint_id: int
    file: UploadFile
    auth_user: AuthUser
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UploadCheckpointFileResponse:
        with self.uow_manager as uow:
            if not any(self.file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
                raise InvalidFileType

            project = uow.projects.get_by_id(self.project_id)
            if project is None:
                raise ProjectNotFound

            checkpoint = uow.checkpoints.get_by_id(self.checkpoint_id)
            if checkpoint is None:
                raise CheckpointNotFound

            project_checkpoint = uow.projects_checkpoints.get_by_id(
                project_id=self.project_id, checkpoint_id=self.checkpoint_id
            )

            # Если запись в project_checkpoint уже существует, то это значит, что
            # данный чек-пойнт для этого проекта уже закрыт
            if project_checkpoint is not None:
                raise FileAlreadyUploaded

            user = uow.users.get_by_sub(self.auth_user.sub)
            file_path = get_checkpoint_file_path(self.project_id, self.file.filename)

            projects_checkpoints = uow.projects_checkpoints.create(
                project_id=self.project_id,
                checkpoint_id=self.checkpoint_id,
                user_id=user.id,
                file_path=file_path,
                file_name=self.file.filename,
            )
            # refresh нужен для того, чтобы в экземпляре ProjectModel обновились
            # связанные объекты CheckpointModel - relationship checkpoints
            uow.projects.refresh(project)

            # Закрыть чек-пойнт возможно только, если данный чек-пойнт относится к
            # активному чек-листу того гейта на котором находится проект
            try:
                active_checklist = self._get_active_checklist(uow, project)
            except ChecklistNotFound:
                raise

            project_gate_state_machine = ProjectGateStateMachine(
                project=project,
                active_checklist=active_checklist,
                previos_checklist=active_checklist,
                grade_calc_checklists=sync_get_grade_calc_checklists(uow, project),
            )
            # Попытка перевести проект на следующий гейт, если для этого выполнены не
            # все условия то возникает исключение MachineError, но это не значит, что
            # данный чек-пойнт не закрыт, поэтому исключение игнорируется и транзакция
            # не откатывается
            try:
                commands = project_gate_state_machine.advance_to_next_gate()
            except MachineError:
                pass
            else:
                for command in commands:
                    command.execute(uow=uow)

            # Если не удается сохранить файл, то это значит, что чек-пойнт не закрыт и
            # транзакция откатывается
            sync_save_file(file_path, self.file.file)

            if not sync_path_exists(file_path):
                raise FileUploadFailed

            logger.info(
                "Saved file for closing the project checkpoint: file_path={}, project_id={}, checkpoint_id={}",
                file_path,
                self.project_id,
                checkpoint.id,
            )

        return UploadCheckpointFileResponse.model_validate(projects_checkpoints)

    def _get_active_checklist(
        self, uow: SyncUnitOfWork, project: ProjectModel
    ) -> ChecklistModel:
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

        if self.checkpoint_id not in {x.id for x in active_checklist.checkpoints}:
            raise ChecklistNotFound

        return active_checklist
