from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.storage import Storage


@dataclass
class CreateStorageUseCase:
    uow_manager: SyncUnitOfWorkManager
    data: dict
    name: str

    def __call__(self) -> Storage:
        with self.uow_manager as uow:
            storage = uow.storage.create(self.data, self.name)
            pydantic_obj = Storage.model_validate(storage)
            return pydantic_obj
