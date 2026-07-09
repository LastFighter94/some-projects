from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import Response

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.mining.mining_inform_data import MiningInformDataForm
from schemas.temp.mining.mining_inform_data import MiningInformDataListResponse
from schemas.temp.mining.mining_inform_group import MiningInformGroupForm
from schemas.temp.mining.mining_inform_group import MiningInformGroupListResponse
from schemas.users.user import AuthUser
from usecases.temp.mining.create_mining_inform import CreateMiningInformDataUseCase
from usecases.temp.mining.create_mining_inform import CreateMiningInformGroupUseCase
from usecases.temp.mining.delete_mining_inform import DeleteMiningInformDataUseCase
from usecases.temp.mining.delete_mining_inform import DeleteMiningInformGroupUseCase
from usecases.temp.mining.get_mining_inform import GetMiningInformDatasUseCase
from usecases.temp.mining.get_mining_inform import GetMiningInformGroupsUseCase
from usecases.temp.mining.update_mining_inform import UpdateMiningInformDataUseCase
from usecases.temp.mining.update_mining_inform import UpdateMiningInformGroupUseCase

router = APIRouter()


@router.post("/group")
def create_mining_inform_group(
    uow_manager: SyncUnitOfWorkManagerDep,
    creation_data: MiningInformGroupForm,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    mining_inform_group_use_case = CreateMiningInformGroupUseCase(
        uow_manager, creation_data, user
    )
    mining_inform_group = mining_inform_group_use_case()
    return mining_inform_group


@router.get("/group", response_model=MiningInformGroupListResponse)
def get_mining_inform_groups(uow_manager: SyncUnitOfWorkManagerDep):
    mining_inform_groups_use_case = GetMiningInformGroupsUseCase(uow_manager)
    result = mining_inform_groups_use_case()
    return result


@router.delete("/group/{mining_inform_group_id}")
def delete_mining_inform_group(
    uow_manager: SyncUnitOfWorkManagerDep, mining_inform_group_id: int
):
    delete_mining_inform_group_use_case = DeleteMiningInformGroupUseCase(
        uow_manager, mining_inform_group_id
    )
    delete_mining_inform_group_use_case()
    return Response(status_code=200)


@router.put("/group/{mining_inform_group_id}")
def update_mining_inform_group(
    uow_manager: SyncUnitOfWorkManagerDep,
    mining_inform_group_id: int,
    update_data: MiningInformGroupForm,
    user: Annotated[AuthUser, Depends(get_current_user)],
):
    update_mining_inform_group_use_case = UpdateMiningInformGroupUseCase(
        uow_manager, mining_inform_group_id, update_data, user
    )
    result = update_mining_inform_group_use_case()
    return result


@router.post("/data")
def create_mining_inform_data(
    uow_manager: SyncUnitOfWorkManagerDep, creation_data: MiningInformDataForm
):
    mining_inform_data_use_case = CreateMiningInformDataUseCase(
        uow_manager, creation_data
    )
    mining_inform_group = mining_inform_data_use_case()
    return mining_inform_group


@router.get("/data", response_model=MiningInformDataListResponse)
def get_mining_inform_datas(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int
    | None = Query(
        default=None,
        description="ID инвест. проекта",
    ),
):
    mining_inform_datas_use_case = GetMiningInformDatasUseCase(
        uow_manager, investment_project_id=investment_project_id
    )
    result = mining_inform_datas_use_case()
    return result


@router.get("/data/{mining_inform_data_id}")
def get_mining_inform_data(
    uow_manager: SyncUnitOfWorkManagerDep, mining_inform_data_id: int
):
    mining_inform_data_use_case = GetMiningInformDatasUseCase(
        uow_manager, mining_inform_data_id
    )
    result = mining_inform_data_use_case()
    return result


@router.delete("/data/{mining_inform_data_id}")
def delete_mining_inform_data(
    uow_manager: SyncUnitOfWorkManagerDep, mining_inform_data_id: int
):
    delete_mining_inform_data_use_case = DeleteMiningInformDataUseCase(
        uow_manager, mining_inform_data_id
    )
    delete_mining_inform_data_use_case()
    return Response(status_code=200)


@router.put("/data/{mining_inform_data_id}")
def update_mining_inform_data(
    uow_manager: SyncUnitOfWorkManagerDep,
    mining_inform_data_id: int,
    update_data: MiningInformDataForm,
):
    update_mining_inform_data_use_case = UpdateMiningInformDataUseCase(
        uow_manager, mining_inform_data_id, update_data
    )
    result = update_mining_inform_data_use_case()
    return result
