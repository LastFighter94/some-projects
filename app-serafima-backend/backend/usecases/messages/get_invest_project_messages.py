from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageCount


@dataclass
class GetInvestProjectMessagesUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int

    def __call__(self) -> MessageCount:
        with self.uow_manager as uow:
            messages_count = uow.messages.get_messages_count_by_invest_project_id(
                self.investment_project_id
            )
            return MessageCount(count=messages_count)
