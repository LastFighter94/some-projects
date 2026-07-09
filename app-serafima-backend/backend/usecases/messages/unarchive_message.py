from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageResponse


@dataclass
class UnarchiveMessageUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int

    def __call__(self) -> MessageResponse:
        with self.uow_manager as uow:
            unarchived_message = uow.messages.unarchive(self.message_id)
            pydantic_obj = MessageResponse.model_validate(unarchived_message)
            return pydantic_obj
