from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageResponse


@dataclass
class GetMessageByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int

    def __call__(self) -> MessageResponse:
        with self.uow_manager as uow:
            model_objs = uow.messages.get_message_by_id(self.message_id)
            pydantic_objs = MessageResponse.model_validate(model_objs)
            return pydantic_objs
