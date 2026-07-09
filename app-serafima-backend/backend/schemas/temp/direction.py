from schemas import ConfBaseModel
from schemas.users.user import UserShortResponse


class DirectionForm(ConfBaseModel):
    title: str | None = None
    is_archived: bool | None = None


class DirectionResponse(ConfBaseModel):
    id: int
    title: str | None
    is_archived: bool | None = False
    created_by: UserShortResponse | None
    updated_by: UserShortResponse | None


class DirectionListResponse(ConfBaseModel):
    data: list[DirectionResponse]
