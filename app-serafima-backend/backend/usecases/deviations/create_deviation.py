from dataclasses import dataclass

from sqlalchemy.orm import Session

from api.v1.depends import AuthUser
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import OperationNotFound
from mdm.dals.gant_tree_DAL import SyncGanttTreeDAL
from models import DeviationModel
from schemas.deviations import DeviationCreateRequest
from schemas.deviations import DeviationResponse
from services.gonec import GonecNotification
from services.messages.sending_message_data import NotificationContentGenerator


@dataclass
class CreateDeviationUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session
    author: AuthUser
    creation_data: DeviationCreateRequest
    operation_id: int

    def __call__(self) -> DeviationResponse:
        ods_dal = SyncGanttTreeDAL(self.ods_session)
        operation = ods_dal.get_gant_obj_by_id(self.operation_id)
        if not operation:
            raise OperationNotFound
        operation_name = operation.operation_name

        with self.uow_manager as uow:
            new_deviation = uow.deviations.create(
                author_email=self.author.work_email,
                reason=self.creation_data.reason,
                root_reason=self.creation_data.root_reason,
                reason_category_id=self.creation_data.reason_category_id,
                is_high_priority=self.creation_data.is_high_priority,
                is_notified=self.creation_data.is_notified,
                operation_id=self.operation_id,
                operation_topic=operation_name,
            )
            self.send_notification(new_deviation)

        pydantic_obj = DeviationResponse.model_validate(new_deviation)
        return pydantic_obj

    def send_notification(self, deviation: DeviationModel, uow: SyncUnitOfWork):
        payload = NotificationContentGenerator.create_deviation_message(deviation)

        email_message = GonecNotification.get_email_message(
            email_recipients=deviation.author,
            data_to_send=payload,
        )
        uow.notifications.create(
            id=email_message["id"],
            content=email_message,
            deviation_id=deviation.id,
        )
