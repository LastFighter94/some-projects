from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.position import PositionResponse
from schemas.users.position import PositionUpdate


@dataclass
class UpdatePositionUseCase:
    position_id: int
    to_update: PositionUpdate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> PositionResponse:
        with self.uow_manager as uow:
            obj = uow.positions.update(self.position_id, self.to_update)
            position_response = PositionResponse.model_validate(
                obj, from_attributes=True
            )
            return position_response
