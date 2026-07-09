from dataclasses import dataclass

from fastapi import UploadFile
from sqlalchemy.orm import Session

from api.v1.depends import AuthUser
from database.unit_of_work import SyncUnitOfWorkManager
from enums.news import NewsSourceTypeEnum
from enums.news import OperNewsSourceEnum
from models import MessageModel
from schemas.messages_assignments.message import CreateInvestProjectMessageForm
from schemas.messages_assignments.message import CreateOperationMessageForm
from schemas.messages_assignments.message import CreateProjectMessageForm
from schemas.messages_assignments.message import CreateResponseToMessageForm
from services.gonec import GonecNotification
from services.messages.create_operation import GetOrCreateOperationForMessage
from services.messages.create_operation import OperationCreationResult
from services.messages.save_file import save_message_file
from services.messages.sending_message_data import NotificationContentGenerator
from services.messages.sending_message_data import OperationDataForMessage


@dataclass
class CreateMessageUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session | None
    creation_data: (
        CreateProjectMessageForm
        | CreateOperationMessageForm
        | CreateInvestProjectMessageForm
        | CreateResponseToMessageForm
    )
    created_by: AuthUser
    file: UploadFile | None
    source_type: NewsSourceTypeEnum | None = None

    def __call__(self):
        if isinstance(self.creation_data.recipient, str):
            self.creation_data.recipient = self.creation_data.recipient.split(", ")

        with self.uow_manager as uow:
            if self.creation_data.parent_message_id:
                uow.messages.messages_id_validation(
                    self.creation_data.parent_message_id
                )
            get_or_create_operation = GetOrCreateOperationForMessage(
                uow=uow,
                creation_data=self.creation_data,
                ods_session=self.ods_session,
            )
            create_operation_result = get_or_create_operation()

            if self.file:
                file_path, file_name = save_message_file(self.file)
            else:
                file_path, file_name = None, None

            parent_message_id = (
                self.creation_data.parent_message_id
                if self.creation_data.parent_message_id
                else None
            )
            created_message = uow.messages.create_message(
                operation_id=create_operation_result.operation_id,
                created_by=self.created_by.work_email,
                recipient=self.creation_data.recipient,
                title=self.creation_data.title,
                message=self.creation_data.message,
                file_path=file_path,
                file_name=file_name,
                is_urgent=self.creation_data.is_urgent,
                parent_message_id=parent_message_id,
            )
            self.create_news(created_message, create_operation_result)
            self.send_notification(created_message)
        return created_message

    def create_news(
        self, created_message: MessageModel, operation_result: OperationCreationResult
    ):
        with self.uow_manager as uow:
            if self.source_type == NewsSourceTypeEnum.MILESTONE:
                uow.milestone_news.create_milestone_news(
                    name=created_message.title,
                    reason=created_message.message,
                    priority=created_message.is_urgent,
                    responsibility=created_message.recipient,
                    invest_project_id=self.creation_data.invest_project_id,
                    message_id=created_message.id,
                )
            else:
                uow.oper_news.create_oper_news(
                    source=OperNewsSourceEnum.SERAFIMA,
                    is_critical=created_message.is_urgent,
                    created_at=created_message.created_at,
                    title=created_message.title,
                    content=created_message.message,
                    source_url=created_message.operation_id,
                    invest_project_id=operation_result.investment_project_id,
                    message_id=created_message.id,
                )

    def send_notification(self, created_message: MessageModel):
        with self.uow_manager as uow:
            operation_data_dto = OperationDataForMessage.get(
                uow=uow, operation_id=created_message.operation_id
            )
            payload = NotificationContentGenerator.create_message(
                message=created_message, data=operation_data_dto
            )

            email_message = GonecNotification.get_email_message(
                email_recipients=created_message.recipient,
                data_to_send=payload,
            )
            uow.notifications.create(
                id=email_message["id"],
                content=email_message,
                message_id=created_message.id,
            )

            telegram_message = GonecNotification.get_telegram_message(
                invest_project_name=operation_data_dto.investment_project_name,
                data_to_send=payload,
            )
            uow.notifications.create(
                id=telegram_message["id"],
                content=telegram_message,
                message_id=created_message.id,
            )
