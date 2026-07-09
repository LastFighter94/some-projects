from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import CheckpointNotFound
from schemas.projects.checkpoint import SingleCheckpointResponse
from schemas.projects.checkpoint import UpdateCheckpointRequest


@dataclass
class UpdateCheckpointUseCase:
    checkpoint_id: int
    data_to_update: UpdateCheckpointRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleCheckpointResponse:
        with self.uow_manager as uow:
            checkpoint = uow.checkpoints.get_by_id(self.checkpoint_id)

            if checkpoint is None:
                raise CheckpointNotFound

            data_to_update = self.data_to_update.model_dump(exclude_unset=True)

            updated_fields = []

            for attr_name, value in data_to_update.items():
                setattr(checkpoint, attr_name, value)
                updated_fields.append(attr_name)

            uow.checkpoints.update(checkpoint)
            return SingleCheckpointResponse.model_validate(
                checkpoint, from_attributes=True
            )
