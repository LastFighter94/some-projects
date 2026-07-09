from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.messages_assignments.message import MessageWithUserFIOListResponse
from schemas.messages_assignments.message import MessageWithUserFIOResponse


@dataclass
class GetUserMessagesUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int

    def __call__(self) -> MessageWithUserFIOListResponse:
        with self.uow_manager as uow:
            current_user = uow.users.get_by_id(self.user_id)

            work_email = current_user.work_email

            messages = uow.messages.get_user_messages(work_email)

            email_list = []
            email_to_full_name = {}

            for item in messages:
                item.recipient_str = []
                diff_email_list = list(
                    set([item.created_by] + item.recipient) - set(email_list)
                )
                if diff_email_list:
                    for user in uow.users.get_all_by_work_emails(diff_email_list):
                        email_to_full_name[user.work_email] = user.full_name.replace(
                            "  ", " "
                        )
                    email_list += diff_email_list
                for work_email in item.recipient:
                    item.recipient_str.append(email_to_full_name.get(work_email, ""))

                item.created_by_str = email_to_full_name.get(item.created_by, "")

            pydantic_objs = [
                MessageWithUserFIOResponse.model_validate(x) for x in messages
            ]
            return MessageWithUserFIOListResponse(messages=pydantic_objs)
