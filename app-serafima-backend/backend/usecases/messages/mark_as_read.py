from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageResponse
from schemas.users.user import AuthUser


@dataclass
class MarkMessageAsReadUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int
    user: AuthUser

    def __call__(self) -> MessageResponse:
        with self.uow_manager as uow:
            marked_message = uow.messages.mark_as_read(message_id=self.message_id)
            uow.messages.create_readed_message(
                message_id=self.message_id, user_email=self.user.sub
            )
            pydantic_obj = MessageResponse.model_validate(marked_message)
            return pydantic_obj
