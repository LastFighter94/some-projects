from fastapi import APIRouter
from fastapi import Response
from fastapi import UploadFile

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.timeline import TimelineListResponse
from usecases.temp.timeline.get_timeline import GetTimelineUseCase
from usecases.temp.timeline.upload_timeline import UploadTimelineUseCase

router = APIRouter()


@router.post("/upload")
def upload_file(
    uow_manager: SyncUnitOfWorkManagerDep,
    file: UploadFile = UploadFile,
    monitoring_version: str | None = None,
):
    upload_timeline_use_case = UploadTimelineUseCase(
        uow_manager,
        file,
        monitoring_version,
    )
    upload_timeline_use_case()
    return Response(status_code=200)


@router.get("/{investment_project_id}", response_model=TimelineListResponse)
def get_timeline(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: str | None = None,
    order: str = "asc",
):
    timeline = GetTimelineUseCase(
        uow_manager,
        investment_project_id,
        monitoring_version,
        order,
    )
    result = timeline()
    return result
