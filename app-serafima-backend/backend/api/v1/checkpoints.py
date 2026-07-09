from fastapi import APIRouter

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.projects.checkpoint import SingleCheckpointResponse
from schemas.projects.checkpoint import UpdateCheckpointRequest
from usecases.checkpoints.update_checkpoint import UpdateCheckpointUseCase


router = APIRouter()


@router.patch("/{checkpoint_id}", response_model=SingleCheckpointResponse)
def update_checklist(
    checkpoint_id: int,
    body: UpdateCheckpointRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    update_checkpoint_use_case = UpdateCheckpointUseCase(
        checkpoint_id=checkpoint_id, data_to_update=body, uow_manager=uow_manager
    )
    response_model = update_checkpoint_use_case()
    return response_model
