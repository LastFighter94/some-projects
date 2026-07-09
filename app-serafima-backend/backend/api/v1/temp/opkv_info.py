from typing import Annotated

from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import UploadFile

from api.v1.depends import get_current_user
from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.temp.opkv_info import OPKVClusterCountListResponse
from schemas.temp.opkv_info import OPKVFromFileResponse
from schemas.temp.opkv_info import OPKVListResponse
from schemas.temp.opkv_info import OPKVResponse
from services.auth_tokens import AuthUser
from usecases.temp.opkv_info import GetOPKVByIdUseCase
from usecases.temp.opkv_info import GetOPKVClusterListUseCase
from usecases.temp.opkv_info import GetOPKVListUseCase
from usecases.temp.opkv_info import LoadOPKVDataFromFileUseCase

router = APIRouter()


@router.get(
    "/cluster",
    response_model=OPKVListResponse,
    # dependencies=[Depends(CheckPermissions("opkv_info_read"))],
)
def get_all_opkv_cluster_info(
    uow_manager: SyncUnitOfWorkManagerDep,
    cluster: str = Query(),
    status: str
    | None = Query(
        default=None,
    ),
    affect_is: bool
    | None = Query(
        default=None,
    ),
):
    get_opkv_info_use_case = GetOPKVListUseCase(
        uow_manager=uow_manager,
        investment_project_id=None,
        cluster=cluster,
        status=status,
        affect_is=affect_is,
    )
    response_model = get_opkv_info_use_case()
    return response_model


@router.get(
    "/cluster/counts",
    response_model=OPKVClusterCountListResponse,
    # dependencies=[Depends(CheckPermissions("opkv_info_read"))],
)
def get_opkv_cluster_counts_info(
    uow_manager: SyncUnitOfWorkManagerDep,
    cluster: str | None = Query(default=None),
):
    get_opkv_cluster_counts_info = GetOPKVClusterListUseCase(
        uow_manager=uow_manager,
        cluster=cluster,
    )
    response_model = get_opkv_cluster_counts_info()
    return response_model


@router.get(
    "/investment_project",
    response_model=OPKVListResponse,
    # dependencies=[Depends(CheckPermissions("opkv_info_read"))],
)
def get_all_opkv_inv_project_info(
    uow_manager: SyncUnitOfWorkManagerDep,
    investment_project_id: int = Query(),
    status: str
    | None = Query(
        default=None,
    ),
    affect_is: bool
    | None = Query(
        default=None,
    ),
):
    get_opkv_info_use_case = GetOPKVListUseCase(
        uow_manager=uow_manager,
        cluster=None,
        investment_project_id=investment_project_id,
        status=status,
        affect_is=affect_is,
    )
    response_model = get_opkv_info_use_case()
    return response_model


@router.get(
    "/{opkv_id}",
    response_model=OPKVResponse | None,
    # dependencies=[Depends(CheckPermissions("opkv_info_read"))],
)
def get_opkv_info_by_id(opkv_id: int, uow_manager: SyncUnitOfWorkManagerDep):
    get_opkv_info_use_case = GetOPKVByIdUseCase(
        uow_manager=uow_manager, opkv_id=opkv_id
    )
    response_model = get_opkv_info_use_case()
    return response_model


@router.post(
    "/loadFromFile/",
    response_model=OPKVFromFileResponse,
    # dependencies=[Depends(CheckPermissions("opkv_info_load"))],
)
def load_opkv_info_from_xlsx_file(
    file: UploadFile,
    user: Annotated[AuthUser, Depends(get_current_user)],
    uow_manager: SyncUnitOfWorkManagerDep,
):
    load_opkv_info_use_case = LoadOPKVDataFromFileUseCase(
        file=file,
        auth_user=user,
        uow_manager=uow_manager,
    )
    response_model = load_opkv_info_use_case()
    return response_model
