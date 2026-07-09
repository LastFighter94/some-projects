from datetime import datetime

from schemas import ConfBaseModel


class FAParserDataResponse(ConfBaseModel):
    id: int
    category: str | None
    value: float | None
    comment: str | None
    endpoint_code: str | None
    created_at: datetime
    investment_project_id: int | None
    monitoring_id: int | None
    start_value: float | None


class FAParserDataListResponse(ConfBaseModel):
    items: list[FAParserDataResponse]


class FAParserDataDTO(ConfBaseModel):
    endpoint_code: str | None
    investment_project_id: int | None
    monitoring_id: int | None
    category: str | None
    value: float | None
    comment: str | None
    updated_by_id: int | None
    start_value: float | None
