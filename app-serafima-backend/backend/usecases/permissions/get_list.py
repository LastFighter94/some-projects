from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from schemas import ConfBaseModel


class PermissionDetail(ConfBaseModel):
    id: int
    name: str
    codename: str
    created_at: datetime | None


class PermissionsList(ConfBaseModel):
    items: list[PermissionDetail]


@dataclass
class GetPermissionsListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> PermissionsList:
        with self.uow_manager as uow:
            permissions = uow.permissions.get_all()

        items = [PermissionDetail.model_validate(x) for x in permissions]
        return PermissionsList(items=items)
