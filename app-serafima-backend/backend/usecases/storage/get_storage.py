from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import StorageNotFound
from schemas.storage import Storage


@dataclass
class GetStorageUseCase:
    uow_manager: SyncUnitOfWorkManager
    name: str

    def __call__(self):
        with self.uow_manager as uow:
            storage = uow.storage.get(self.name)
            if not storage:
                raise StorageNotFound
            pydantic_obj = Storage.model_validate(storage)
            return pydantic_obj
