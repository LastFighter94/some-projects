from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.opex import OpexMonitoringResponse


@dataclass
class GetOpexMOnitoringUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> OpexMonitoringResponse:
        with self.uow_manager as uow:
            uniq_monitoring = uow.opex.get_uniq_monitoring()

        return OpexMonitoringResponse(items=uniq_monitoring)
