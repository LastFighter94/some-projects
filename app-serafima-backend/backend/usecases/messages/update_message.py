from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageResponse
from schemas.messages_assignments.message import MessageUpdate


@dataclass
class UpdateMessageUseCase:
    message_id: int
    to_update: MessageUpdate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> MessageResponse:
        with self.uow_manager as uow:
            obj = uow.messages.update(self.message_id, self.to_update)
            message_response = MessageResponse.model_validate(obj, from_attributes=True)
            return message_response
