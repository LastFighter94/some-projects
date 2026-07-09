from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteDeviationUseCase:
    uow_manager: SyncUnitOfWorkManager
    deviation_id: int

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.deviations.delete_deviation(self.deviation_id)
