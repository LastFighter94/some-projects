from datetime import date
from typing import Optional

from fastapi import APIRouter
from fastapi import Query
from fastapi import Request

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.calendar import CalendarDataResponse
from usecases.calendar.calendar import GetCalendarListUseCase

router = APIRouter()


@router.get("/", response_model=list[CalendarDataResponse])
def get_all_calendar(
    uow_manager: SyncUnitOfWorkManagerDep,
    request: Request,
    start_date: Optional[date] = Query(
        default=None,
        description="Дата начала в формате YYYY-MM-DD",
    ),
    end_date: Optional[date] = Query(
        default=None,
        description="Дата окончания в формате YYYY-MM-DD",
    ),
):
    get_all_use_case = GetCalendarListUseCase(
        uow_manager=uow_manager,
        start_date=start_date,
        end_date=end_date,
        host=request.headers.get("referer"),
    )
    response_model = get_all_use_case()
    return response_model
