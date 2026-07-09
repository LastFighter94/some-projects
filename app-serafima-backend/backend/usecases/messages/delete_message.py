from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteMessageUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.messages.delete(
                message_id=self.message_id,
            )
