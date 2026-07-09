from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.direction import DirectionListResponse
from schemas.temp.direction import DirectionResponse


@dataclass
class GetDirectionsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> DirectionListResponse:
        with self.uow_manager as uow:
            directions = uow.directions.get_all_directions()
            result = [DirectionResponse.model_validate(x) for x in directions]
            return DirectionListResponse(data=result)
