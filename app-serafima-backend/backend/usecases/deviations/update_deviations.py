from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.deviations import DeviationResponse
from schemas.deviations import DeviationUpdate


@dataclass
class UpdateDeviationUseCase:
    uow_manager: SyncUnitOfWorkManager
    deviation_id: int
    update_data: DeviationUpdate

    def __call__(self) -> DeviationResponse:
        with self.uow_manager as uow:
            updated_deviation = uow.deviations.update_deviation(
                self.deviation_id, self.update_data
            )
            result = DeviationResponse.model_validate(updated_deviation)
        return result
