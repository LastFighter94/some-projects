from datetime import datetime

from schemas import ConfBaseModel


class DeviationCreateRequest(ConfBaseModel):
    reason: str
    root_reason: str
    reason_category_id: str | None
    is_high_priority: bool
    is_notified: bool


class DeviationResponse(ConfBaseModel):
    id: int
    operation_id: int | None
    operation_topic: str | None
    reason_category_id: str | None
    author: str | None
    reason: str | None
    root_reason: str | None
    is_high_priority: bool | None
    is_notified: bool
    created_at: datetime
    updated_at: datetime


class DeviationUpdate(ConfBaseModel):
    operation_topic: str | None
    reason: str | None
    reason_category_id: str | None = None
    root_reason: str | None = None


class DeviationListResponse(ConfBaseModel):
    deviations: list[DeviationResponse]


class DeviationDTO(ConfBaseModel):
    operation_id: int
    operation_topic: str
    author: str | None = None
    reason: str | None = None
    reason_category_id: str | None = None
    root_reason: str | None = None
    is_high_priority: bool | None = None
    is_notified: bool | None = False
