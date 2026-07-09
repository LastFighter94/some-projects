from datetime import datetime

from pydantic import field_serializer

from schemas import ConfBaseModel
from schemas.users.user import UserShortResponse


class MiningInformGroupForm(ConfBaseModel):
    title: str | None = None


class MiningInformGroupShortResponse(ConfBaseModel):
    id: int
    title: str | None


class MiningInformGroupResponse(ConfBaseModel):
    id: int
    title: str | None
    created_by: UserShortResponse | None
    updated_by: UserShortResponse | None
    created_at: datetime | None
    updated_at: datetime | None

    @field_serializer("created_at")
    def serialize_created_at(self, created_at: datetime, _info):
        if created_at:
            return created_at.strftime("%d.%m.%Y")
        return None

    @field_serializer("updated_at")
    def serialize_updated_at(self, updated_at: datetime, _info):
        if updated_at:
            return updated_at.strftime("%d.%m.%Y")
        return None


class MiningInformGroupListResponse(ConfBaseModel):
    data: list[MiningInformGroupResponse]
