from fastapi import APIRouter
from fastapi import Response

from api.v1.depends import SyncUnitOfWorkManagerDep
from schemas.storage import Storage
from usecases.storage.create_storage import CreateStorageUseCase
from usecases.storage.delete_storage import DeleteStorageUseCase
from usecases.storage.get_names import GetStorageNamesUseCase
from usecases.storage.get_storage import GetStorageUseCase
from usecases.storage.update_storage import UpdateStorageUseCase

router = APIRouter()


@router.post("", response_model=Storage)
def create_storage(data: dict, name: str, uow_manager: SyncUnitOfWorkManagerDep):
    storage_use_case = CreateStorageUseCase(uow_manager, data, name)
    result = storage_use_case()
    return result


@router.get("/names")
def get_all_storage_names(
    uow_manager: SyncUnitOfWorkManagerDep, search: str | None = None
):
    get_names_use_case = GetStorageNamesUseCase(uow_manager, search)
    result = get_names_use_case()
    return result


@router.get("/{name}")
def get_storage_by_name(name: str, uow_manager: SyncUnitOfWorkManagerDep):
    storage_use_case = GetStorageUseCase(uow_manager, name)
    result = storage_use_case()
    return result


@router.put("/{name}")
def update_storage_by_name(
    name: str, data: dict, uow_manager: SyncUnitOfWorkManagerDep
):
    storage_use_case = UpdateStorageUseCase(uow_manager, data, name)
    result = storage_use_case()
    return result


@router.delete("/{name}")
def delete_storage_by_name(name: str, uow_manager: SyncUnitOfWorkManagerDep):
    storage_use_case = DeleteStorageUseCase(uow_manager, name)
    storage_use_case()
    return Response(status_code=200)
