from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteDirectionUseCase:
    uow_manager: SyncUnitOfWorkManager
    direction_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.directions.delete_direction(self.direction_id)
