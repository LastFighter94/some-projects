from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ArchivePeriodError
from schemas.messages_assignments.message import MessageListResponse
from schemas.messages_assignments.message import MessageResponse


@dataclass
class GetMessagesUseCase:
    uow_manager: SyncUnitOfWorkManager
    project_id: int | None = None
    gant_id: int | None = None
    archive_period: int | None = None

    def __call__(self) -> MessageListResponse:
        with self.uow_manager as uow:
            if self.archive_period is not None:
                if self.archive_period <= 0:
                    raise ArchivePeriodError
                model_objs = uow.messages.get_archived_messages(self.archive_period)
            else:
                model_objs = uow.messages.get_all(
                    project_id=self.project_id,
                    gant_operation_id=self.gant_id,
                    with_assignments=True,
                )
                for obj in model_objs:
                    setattr(obj, "assignments_count", len(obj.assignments))

            pydantic_objs = [MessageResponse.model_validate(obj) for obj in model_objs]
            return MessageListResponse(messages=pydantic_objs)
