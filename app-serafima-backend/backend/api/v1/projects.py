from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.projects.checkpoint import UploadCheckpointFileResponse
from schemas.projects.gate_grade import GateGradeResponse
from schemas.projects.gate_history import CloseGateResponse
from schemas.projects.gate_history import GateHistoryListResponse
from schemas.users.user import AuthUser
from usecases.checkpoints.upload_checkpoint_file import UploadCheckpointFileUseCase
from usecases.gates.close_gate_by_user import CloseGateByUserUseCase
from usecases.gates.get_gate_grade import GetGateGradeForProjectUseCase
from usecases.gates.get_gate_history import GetGateHistoryByProjectUseCase


router = APIRouter()


@router.post(
    "/{project_id}/checkpoints/{checkpoint_id}/upload",
    response_model=UploadCheckpointFileResponse,
)
def upload_checkpoint_file(
    project_id: int,
    checkpoint_id: int,
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
):
    upload_checkpoint_file_use_case = UploadCheckpointFileUseCase(
        project_id=project_id,
        checkpoint_id=checkpoint_id,
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = upload_checkpoint_file_use_case()
    return response_model


@router.post(
    "/{project_id}/gates/close",
    response_model=CloseGateResponse,
)
def close_gate_by_user(
    project_id: int,
    file: UploadFile,
    uow_manager: SyncUnitOfWorkManagerDep,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    close_gate_by_user_use_case = CloseGateByUserUseCase(
        project_id=project_id,
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = close_gate_by_user_use_case()
    return response_model


@router.get(
    "/{project_id}/gates/history",
    response_model=GateHistoryListResponse,
)
def get_gate_history_for_project(
    project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_gate_history_for_project_use_case = GetGateHistoryByProjectUseCase(
        project_id=project_id,
        uow_manager=uow_manager,
    )
    response_model = get_gate_history_for_project_use_case()
    return response_model


@router.get(
    "/{project_id}/gates/grade",
    response_model=GateGradeResponse,
)
def get_gate_grade_for_project(
    project_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_gate_grade_for_project = GetGateGradeForProjectUseCase(
        project_id=project_id,
        uow_manager=uow_manager,
    )
    response_model = get_gate_grade_for_project()
    return response_model
