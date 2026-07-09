from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.position import PositionCreate
from schemas.users.position import PositionResponse


@dataclass
class CreatePositionUseCase:
    to_create: PositionCreate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> PositionResponse:
        with self.uow_manager as uow:
            obj = uow.positions.create(self.to_create)
            position_response = PositionResponse.model_validate(
                obj, from_attributes=True
            )
            return position_response
