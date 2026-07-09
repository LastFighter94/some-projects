from datetime import date
from datetime import datetime

from pydantic import Field
from pydantic import model_validator

from exceptions.api import UserReplacementError
from schemas import ConfBaseModel
from schemas.general import convert_date
from schemas.general import convert_datetime
from schemas.users.user import UserShortResponse


class UserReplacementData(ConfBaseModel):
    start_date: date
    end_date: date
    # Сотрудник-заместитель
    replaces_user_id: int
    # Тот сотрудник, кого нужно заместить
    replaced_user_id: int

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }


class UserReplacementCreate(UserReplacementData):
    @model_validator(mode="after")
    def _validate_dates(self):
        current_date = datetime.now().date()
        if self.start_date >= self.end_date:
            raise UserReplacementError("start_date >= end_date!")
        if self.start_date < current_date:
            raise UserReplacementError("start_date < current_date!")
        if self.end_date <= current_date:
            raise UserReplacementError("end_date <= current_date!")
        return self


class UserReplacementResponse(UserReplacementData):
    id: int
    replaces_user_id: int | None = Field(exclude=True)
    replaced_user_id: int | None = Field(exclude=True)
    replaces_user: UserShortResponse
    replaced_user: UserShortResponse
    created_at: datetime
    status: str


class UserReplacementListResponse(ConfBaseModel):
    data: list[UserReplacementResponse]
