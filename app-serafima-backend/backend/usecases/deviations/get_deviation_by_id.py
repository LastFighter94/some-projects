from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.deviations import DeviationResponse


@dataclass
class GetDeviationsByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    deviation_id: int | None = None

    def __call__(self) -> DeviationResponse:
        with self.uow_manager as uow:
            deviation = uow.deviations.get_by_id(self.deviation_id)
            pydantic_obj = DeviationResponse.model_validate(deviation)
            return pydantic_obj
