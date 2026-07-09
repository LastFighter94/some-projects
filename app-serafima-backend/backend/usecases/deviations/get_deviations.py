from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.deviations import DeviationListResponse
from schemas.deviations import DeviationResponse


@dataclass
class GetDeviationsUseCase:
    uow_manager: SyncUnitOfWorkManager
    operation_id: int | None = None

    def __call__(self) -> DeviationResponse | DeviationListResponse:
        with self.uow_manager as uow:
            if self.operation_id:
                deviation_obj = uow.deviations.get_by_operation_id(self.operation_id)
                pydantic_objs = [
                    DeviationResponse.model_validate(dev) for dev in deviation_obj
                ]
                return DeviationListResponse(deviations=pydantic_objs)
            else:
                deviation_objs = uow.deviations.get_all()
                pydantic_objs = [
                    DeviationResponse.model_validate(dev) for dev in deviation_objs
                ]
                return DeviationListResponse(deviations=pydantic_objs)
