from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class GetStorageNamesUseCase:
    uow_manager: SyncUnitOfWorkManager
    search: str | None

    def __call__(self):
        with self.uow_manager as uow:
            names = uow.storage.get_names(self.search)
            return names
