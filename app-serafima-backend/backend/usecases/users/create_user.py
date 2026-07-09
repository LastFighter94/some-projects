from dataclasses import dataclass

from pydantic import Field

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel
from schemas.users.users_replace import UserReplacementCreate
from schemas.users.users_replace import UserReplacementResponse


class UserToCreate(ConfBaseModel):
    login: str = Field(max_length=255)
    work_email: str = Field(max_length=255)
    email: str | None = Field(default=None, max_length=255)
    first_name: str = Field(max_length=50)
    last_name: str = Field(max_length=50)
    patronymic: str | None = Field(default=None, max_length=50)


class CreatedUser(ConfBaseModel):
    id: int
    sub: None
    login: str
    work_email: str
    email: str | None
    first_name: str
    last_name: str
    patronymic: str | None


@dataclass
class CreateUserUseCase:
    uow_manager: SyncUnitOfWorkManager
    to_create: UserToCreate

    def __call__(self):
        self.to_create.work_email = self.to_create.work_email.lower()

        with self.uow_manager as uow:
            to_create = self.to_create.model_dump()
            new_user = uow.users.create(**to_create)

        result_model = CreatedUser.model_validate(new_user)
        return result_model


@dataclass
class AddUserReplacementUseCase:
    uow_manager: SyncUnitOfWorkManager
    to_create: UserReplacementCreate

    def __call__(self):
        result_model = None
        with self.uow_manager as uow:
            replaced_user = uow.users.get_by_id(self.to_create.replaced_user_id)
            replaces_user = uow.users.get_by_id(self.to_create.replaces_user_id)
            new_replacement = uow.users_replacement.create(self.to_create)
            uow.users_history.add_user_replacement(
                replaces_user,
                replaced_user,
                self.to_create.start_date,
                self.to_create.end_date,
            )

            result_model = UserReplacementResponse.model_validate(new_replacement)
        return result_model
