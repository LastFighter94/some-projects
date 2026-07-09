from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import UserNotFound
from schemas.deviations import DeviationListResponse
from schemas.deviations import DeviationResponse


@dataclass
class GetUserDeviationsUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int

    def __call__(self) -> DeviationListResponse:
        with self.uow_manager as uow:
            users = uow.users.get_all()
            users_ids = [user.id for user in users]
            if self.user_id not in users_ids:
                raise UserNotFound

            email = (uow.users.get_by_id(self.user_id)).work_email
            deviations = uow.deviations.get_user_deviations(email)

            pydantic_objs = [DeviationResponse.model_validate(x) for x in deviations]
            return DeviationListResponse(deviations=pydantic_objs)
