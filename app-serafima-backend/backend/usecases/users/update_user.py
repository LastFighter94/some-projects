import uuid
from dataclasses import dataclass

from pydantic import Field

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import UserNotFound
from schemas import ConfBaseModel


class UserToUpdate(ConfBaseModel):
    login: str | None = Field(default=None, max_length=255)
    work_email: str | None = Field(default=None, max_length=255)
    email: str | None = Field(default=None, max_length=255)
    first_name: str | None = Field(default=None, max_length=50)
    last_name: str | None = Field(default=None, max_length=50)
    patronymic: str | None = Field(default=None, max_length=50)


class UpdatedUser(ConfBaseModel):
    id: int
    sub: uuid.UUID | None
    login: str
    work_email: str
    email: str | None
    first_name: str
    last_name: str
    patronymic: str | None


@dataclass
class UpdateUserUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int
    to_update: UserToUpdate

    def __call__(self):
        if getattr(self.to_update, "work_email") is not None:
            self.to_update.work_email = self.to_update.work_email.lower()

        data_to_update = self.to_update.model_dump(exclude_unset=True)

        with self.uow_manager as uow:
            user_to_update = uow.users.get_by_id(self.user_id)

            if user_to_update is None:
                raise UserNotFound

            updated_user = uow.users.update(user_to_update, data_to_update)

        result_model = UpdatedUser.model_validate(updated_user)
        return result_model
