from datetime import date
from datetime import datetime

from schemas import ConfBaseModel
from schemas.general import convert_date
from schemas.general import convert_datetime


class AssignmentHistoryResponse(ConfBaseModel):
    comment: str
    created_by_id: int | None
    created_at: datetime
    action_type: str

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }
