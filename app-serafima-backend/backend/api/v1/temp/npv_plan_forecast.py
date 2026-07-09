from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.npv_plan_forecast import NPVPlanForecastFromFileResponse
from schemas.temp.npv_plan_forecast import NPVPlanForecastListResponse
from schemas.temp.npv_plan_forecast import NPVPlanForecastResponse
from services.auth_tokens import AuthUser
from usecases.temp.npv_prognose import GetNPVPlanForecastByIdUseCase
from usecases.temp.npv_prognose import GetNPVPlanForecastListUseCase
from usecases.temp.npv_prognose import LoadNPVPrognoseFromFileUseCase

router = APIRouter()


@router.get("/npv_plan_forecast/", response_model=NPVPlanForecastListResponse)
def get_all_npv_plan_forecast(uow_manager: SyncUnitOfWorkManagerDep):
    get_all_npv_plan_forecast_use_case = GetNPVPlanForecastListUseCase(
        uow_manager=uow_manager
    )
    response_model = get_all_npv_plan_forecast_use_case()
    return response_model


@router.get(
    "/npv_plan_forecast/{npv_id}", response_model=NPVPlanForecastResponse | None
)
def get_npv_plan_forecast_by_id(npv_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_npv_plan_forecast_by_id_use_case = GetNPVPlanForecastByIdUseCase(
        uow_manager=uow_manager,
        npv_id=npv_id,
    )
    response_model = get_npv_plan_forecast_by_id_use_case()
    return response_model


@router.post(
    "/loadFromFile/",
    response_model=NPVPlanForecastFromFileResponse,
)
def load_npv_plan_forecast_from_xlsx_file(
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
):
    load_npv_plan_use_case = LoadNPVPrognoseFromFileUseCase(
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = load_npv_plan_use_case()
    return response_model
