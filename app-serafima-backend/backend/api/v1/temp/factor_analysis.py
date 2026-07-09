from fastapi import APIRouter

from api.v1.depends import SyncUnitOfWorkManagerDep
from usecases.temp.factor_analysis.get_factor_analysis import (
    GetFactorAnalysisDataUseCase,
)

router = APIRouter()


@router.get("/factor_analysis")
def get_factor_analysis_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int,
    monitoring_version: int,
):
    get_factor_analysis_data_use_case = GetFactorAnalysisDataUseCase(
        uow_manager, investment_project_id, monitoring_version
    )
    result = get_factor_analysis_data_use_case()
    return result
