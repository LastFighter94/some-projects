from typing import List
from typing import Optional

from schemas import ConfBaseModel


class SerafimaMenuResponse(ConfBaseModel):
    object_id: int | None = None
    object_label: str | None = None
    object_code: str | None = None
    object_type: str | None = None
    object_description: str | None = None
    children: Optional[List["SerafimaMenuResponse"]] = None


class SerafimaMenuListResponse(ConfBaseModel):
    menu: list[SerafimaMenuResponse] = None
