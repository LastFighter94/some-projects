from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.direction import DirectionForm
from schemas.temp.direction import DirectionResponse
from schemas.users.user import AuthUser


@dataclass
class CreateDirectionUseCase:
    uow_manager: SyncUnitOfWorkManager
    creation_data: DirectionForm
    user: AuthUser

    def __call__(self):
        with self.uow_manager as uow:
            user_id = uow.users.get_by_work_email(self.user.work_email).id
            direction = uow.directions.create_direction(self.creation_data, user_id)
            result = DirectionResponse.model_validate(direction)
            return result
