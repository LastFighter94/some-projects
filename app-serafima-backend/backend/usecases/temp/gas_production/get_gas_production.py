from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.gas_production import GasProductionListResponse
from schemas.temp.gas_production import GasProductionShortDTO


@dataclass
class GetGasProductionListUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int
    monitoring: str

    def __call__(self) -> GasProductionListResponse:
        with self.uow_manager as uow:
            monitoring_id = None
            if self.monitoring:
                monitoring = uow.monitoring_catalog.get_by_name(self.monitoring)
                monitoring_id = monitoring.id

            model_objs = uow.gas_production.get_all(
                self.investment_project_id, monitoring_id
            )
            pydantic_objs = [
                GasProductionShortDTO.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return GasProductionListResponse(items=pydantic_objs)
