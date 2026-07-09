from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.position import PositionListResponse
from schemas.users.position import PositionResponse


@dataclass
class GetPositionListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> PositionListResponse:
        with self.uow_manager as uow:
            model_objs = uow.positions.get_all()
            pydantic_objs = [
                PositionResponse.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return PositionListResponse(positions=pydantic_objs)


@dataclass
class GetPositionByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    position_id: int

    def __call__(self) -> PositionResponse:
        with self.uow_manager as uow:
            obj = uow.positions.get_by_id(self.position_id)
            position_response = PositionResponse.model_validate(
                obj, from_attributes=True
            )
            return position_response
