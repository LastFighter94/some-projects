from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.assignment import AssignmentsCount


@dataclass
class GetAssignmentsCountUseCase:
    uow_manager: SyncUnitOfWorkManager
    message_id: int

    def __call__(self) -> AssignmentsCount:
        with self.uow_manager as uow:
            messages_count = uow.messages.get_message_assignments_count(
                message_id=self.message_id
            )
            result = AssignmentsCount(count=messages_count)
            return result
