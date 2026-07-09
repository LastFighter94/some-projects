from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import StorageNotFound


@dataclass
class DeleteStorageUseCase:
    uow_manager: SyncUnitOfWorkManager
    name: str

    def __call__(self):
        with self.uow_manager as uow:
            result = uow.storage.delete(self.name)
            if not result:
                raise StorageNotFound
