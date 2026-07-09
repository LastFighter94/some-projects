from datetime import datetime

from pydantic import field_serializer

from schemas import ConfBaseModel


class RoleHistoryResponse(ConfBaseModel):
    id: int
    role_id: int
    action: str
    creation_date: datetime

    @field_serializer("creation_date")
    def serialize_creation_date(self, creation_date: datetime, _info):
        if creation_date:
            return creation_date.strftime("%d-%m-%Y")
        return None


class RoleHistoryListResponse(ConfBaseModel):
    items: list[RoleHistoryResponse]
