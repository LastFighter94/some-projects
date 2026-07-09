from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageCount


@dataclass
class GetMessagesCountUseCase:
    uow_manager: SyncUnitOfWorkManager
    project_id: int | None
    gant_id: int | None

    def __call__(self) -> MessageCount:
        with self.uow_manager as uow:
            messages_count = uow.messages.get_operation_messages_count(
                project_id=self.project_id, gant_operation_id=self.gant_id
            )
            result = MessageCount(count=messages_count)
            return result
