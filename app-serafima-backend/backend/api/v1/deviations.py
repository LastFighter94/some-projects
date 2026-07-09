from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import Response

from api.v1.depends import get_current_user
from api.v1.depends import SyncODSSessionDep
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.deviations import DeviationCreateRequest
from schemas.deviations import DeviationListResponse
from schemas.deviations import DeviationResponse
from schemas.deviations import DeviationUpdate
from schemas.users.user import AuthUser
from usecases.deviations.check_gantt_tree import CheckGanttTreeDeviationsUseCase
from usecases.deviations.create_deviation import CreateDeviationUseCase
from usecases.deviations.delete_deviation import DeleteDeviationUseCase
from usecases.deviations.get_deviation_by_id import GetDeviationsByIdUseCase
from usecases.deviations.get_deviation_categories import GetDeviationCategoriesUseCase
from usecases.deviations.get_deviations import GetDeviationsUseCase
from usecases.deviations.get_user_deviations import GetUserDeviationsUseCase
from usecases.deviations.update_deviations import UpdateDeviationUseCase


router = APIRouter()


@router.post("", response_model=DeviationResponse)
def create_deviation(
    uow_manager: SyncUnitOfWorkManagerDep,
    ods_session: SyncODSSessionDep,
    deviation_data: DeviationCreateRequest,
    gant_operation_id: int = Query(),
    user: AuthUser = Depends(get_current_user),
):
    create_deviation_use_case = CreateDeviationUseCase(
        uow_manager=uow_manager,
        ods_session=ods_session,
        author=user,
        creation_data=deviation_data,
        operation_id=gant_operation_id,
    )
    response_model = create_deviation_use_case()
    return response_model


@router.get("", response_model=DeviationListResponse)
def get_deviations(uow_manager: SyncUnitOfWorkManagerDep):
    deviation = GetDeviationsUseCase(uow_manager)
    result = deviation()
    return result


@router.get("/deviation_categories")
def get_deviation_categories(uow_manager: SyncUnitOfWorkManagerDep):
    deviation = GetDeviationCategoriesUseCase(uow_manager)
    result = deviation()
    return result


@router.get("/operation/{operation_id}", response_model=DeviationListResponse)
def get_deviations_by_operation_id(
    uow_manager: SyncUnitOfWorkManagerDep, operation_id: int
):
    deviation = GetDeviationsUseCase(uow_manager, operation_id)
    result = deviation()
    return result


@router.get("/{deviation_id}", response_model=DeviationResponse)
def get_deviation_by_id(uow_manager: SyncUnitOfWorkManagerDep, deviation_id: int):
    deviation = GetDeviationsByIdUseCase(uow_manager, deviation_id)
    result = deviation()
    return result


@router.get("/user/{user_id}", response_model=DeviationListResponse)
def get_user_deviations(
    user_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    deviations = GetUserDeviationsUseCase(
        uow_manager=uow_manager,
        user_id=user_id,
    )
    result = deviations()
    return result


@router.patch("/{deviation_id}", response_model=DeviationResponse)
def update_deviation(
    deviation_id: int,
    deviation_data: DeviationUpdate,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    update_deviation_use_case = UpdateDeviationUseCase(
        uow_manager=uow_manager,
        deviation_id=deviation_id,
        update_data=deviation_data,
    )
    response_model = update_deviation_use_case()
    return response_model


@router.delete("/{deviation_id}")
def delete_deviation(
    deviation_id: int,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    delete_deviation_use_case = DeleteDeviationUseCase(
        uow_manager=uow_manager,
        deviation_id=deviation_id,
    )
    delete_deviation_use_case()
    return Response(status_code=200)


@router.post("/check_gantt_tree")
def check_gantt_tree(
    uow_manager: SyncUnitOfWorkManagerDep, ods_session: SyncODSSessionDep
):
    deviation = CheckGanttTreeDeviationsUseCase(uow_manager, ods_session)
    deviation()
    return Response(status_code=200)
