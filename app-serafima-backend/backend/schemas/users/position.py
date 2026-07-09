from pydantic import Field

from schemas import ConfBaseModel


class PositionBaseData(ConfBaseModel):
    name: str = Field(max_length=50, default=None)


class PositionCreate(PositionBaseData):
    pass


class PositionUpdate(PositionBaseData):
    pass


class PositionResponse(PositionBaseData):
    id: int


class PositionListResponse(ConfBaseModel):
    positions: list[PositionResponse]


class UsersPositionsData(ConfBaseModel):
    user_id: int
    position_id: int
