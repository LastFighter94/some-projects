from datetime import datetime

from pydantic import Field

from schemas import ConfBaseModel
from schemas.users.user import AuthUserWithId


class CreateCheckpointRequest(ConfBaseModel):
    name: str = Field(max_length=500)
    description: str


class UpdateCheckpointRequest(ConfBaseModel):
    name: str | None = Field(max_length=500, default=None)
    description: str | None = None


class SingleCheckpointResponse(ConfBaseModel):
    id: int
    name: str
    description: str
    created_at: datetime
    updated_at: datetime


class CheckpointsListResponse(ConfBaseModel):
    checkpoints: list[SingleCheckpointResponse]


class UploadCheckpointFileResponse(ConfBaseModel):
    project_id: int
    checkpoint_id: int
    completed_at: datetime
    completed_by_user_id: int
    file_name: str


class CheckpointFileResponse(ConfBaseModel):
    completed_at: datetime
    completed_by_user: AuthUserWithId
    file_name: str


class SingleCheckpointWithFileResponse(ConfBaseModel):
    id: int
    name: str
    description: str
    created_at: datetime
    updated_at: datetime
    upload_data: CheckpointFileResponse | None = None


class CheckpointDTO(ConfBaseModel):
    id: int
    name: str
    description: str
    created_at: datetime
    updated_at: datetime
