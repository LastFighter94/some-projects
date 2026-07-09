from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.role_history import RoleHistoryListResponse
from schemas.users.role_history import RoleHistoryResponse


@dataclass
class GetRoleHistoryUseCase:
    uow_manager: SyncUnitOfWorkManager
    role_id: int

    def __call__(self) -> RoleHistoryListResponse:
        with self.uow_manager as uow:
            role_history = uow.role_history.get_history_by_id(self.role_id)
            pydantic_objs = [
                RoleHistoryResponse.model_validate(item) for item in role_history
            ]
            return RoleHistoryListResponse(items=pydantic_objs)
