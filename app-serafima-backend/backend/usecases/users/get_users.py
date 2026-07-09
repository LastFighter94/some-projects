from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import UserNotFound
from models.users_access.user_replacement import UserReplacementStatus
from schemas.users.user import UserListResponse
from schemas.users.user import UserResponseById
from schemas.users.user import UserResponseWithHistoryById
from schemas.users.users_replace import UserReplacementListResponse


@dataclass
class GetUserListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UserListResponse:
        with self.uow_manager as uow:
            model_objs = uow.users.get_all(need_roles=True, need_positions=True)
            pydantic_objs = [
                UserResponseById.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return UserListResponse(users=pydantic_objs)


@dataclass
class GetUserByIdOrSubUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int | None = None
    user_sub: str | None = None

    def __call__(self) -> UserResponseById:
        with self.uow_manager as uow:
            if self.user_id:
                obj = uow.users.get_by_id(
                    self.user_id,
                    need_roles=True,
                    need_positions=True,
                    need_projects=True,
                )
            elif self.user_sub:
                obj = uow.users.get_by_sub(
                    user_sub=self.user_sub,
                    need_roles=True,
                    need_positions=True,
                    need_projects=True,
                )
                if obj is None:
                    raise UserNotFound

            result = UserResponseById.model_validate(obj)
            return result


@dataclass
class GetUserHistoryByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int
    action_type: str | None = None

    def __call__(self) -> UserResponseWithHistoryById:
        with self.uow_manager as uow:
            obj = uow.users.get_by_id(
                self.user_id, need_history=True, action_type=self.action_type
            )
            result = UserResponseWithHistoryById.model_validate(obj)
            return result


@dataclass
class GetUserReplacementListUseCase:
    uow_manager: SyncUnitOfWorkManager
    user_id: int | None = None

    def __call__(self) -> UserReplacementListResponse:
        with self.uow_manager as uow:
            if self.user_id:
                obj_list = uow.users_replacement.get_by_user_id(self.user_id)
            else:
                obj_list = uow.users_replacement.get_all()
            result = UserReplacementListResponse(data=obj_list)
            return result


@dataclass
class CheckUsersReplacementPolicyUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UserReplacementListResponse:
        with self.uow_manager as uow:
            replacements = uow.users_replacement.get_all_worked()
            current_date = datetime.now().date()
            for item in replacements:
                if item.status == UserReplacementStatus.NOT_STARTED.value:
                    if item.start_date > current_date:
                        continue
                    uow.users_roles.transit_roles_to_user_replace(
                        from_user_id=item.replaced_user.id,
                        to_user_id=item.replaces_user.id,
                    )
                    uow.users_history.start_user_replacement(
                        item.replaces_user,
                        item.replaced_user,
                        item.start_date,
                        item.end_date,
                    )
                    item.status = UserReplacementStatus.RUN.value
                    continue
                if item.status == UserReplacementStatus.RUN.value:
                    if item.end_date <= current_date:
                        uow.users_roles.remove_roles_from_user_replace(
                            from_user_id=item.replaces_user.id
                        )
                        uow.users_history.end_user_replacement(
                            item.replaces_user,
                            item.replaced_user,
                            item.start_date,
                            item.end_date,
                        )
                        item.status = UserReplacementStatus.COMPLETED.value
