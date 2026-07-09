from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageListResponse
from schemas.messages_assignments.message import MessageResponse


@dataclass
class GetChildMessagesByMessageIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int

    def __call__(self) -> MessageListResponse:
        with self.uow_manager as uow:
            child_messages = uow.messages.get_child_messages(self.message_id)
            pydantic_objs = [
                MessageResponse.model_validate(message) for message in child_messages
            ]
            return MessageListResponse(messages=pydantic_objs)
