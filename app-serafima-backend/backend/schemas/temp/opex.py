from datetime import date
from datetime import datetime

from schemas import ConfBaseModel


def convert_datetime(dt: datetime) -> str:
    return dt.strftime("%d.%m.%Y %H:%M")


def convert_date(dt: date) -> str:
    return dt.strftime("%d.%m.%Y")


class OpexInfo(ConfBaseModel):
    created_at: datetime | None

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }


class OpexDetail(ConfBaseModel):
    id: int
    monitoring: str | None
    category: str | None
    month: str | None
    value: float | None
    info: OpexInfo | None


class OpexListResponse(ConfBaseModel):
    investment_project_id: int
    items: list[OpexDetail]


class OpexMonitoringResponse(ConfBaseModel):
    items: list[str]


class AdditionalOpexDTO(ConfBaseModel):
    investment_project_id: int
    category: str | None
    value_base: float | None
    value_0: float | None
    value_1: float | None
    value_back: float | None
    value_sum: float | None
    comment: str | float | None


class AdditionalOpexResponse(ConfBaseModel):
    category: str | None
    value_sum: float | None
    comment: str | None
    info: OpexInfo


class AdditionalOpexListResponse(ConfBaseModel):
    items: list[AdditionalOpexResponse]
