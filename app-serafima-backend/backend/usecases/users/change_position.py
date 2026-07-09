from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.users.position import UsersPositionsData
from schemas.users.user import UserResponseWithPositionsById


@dataclass
class ChangePositionForUserUseCase:
    to_change: UsersPositionsData
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> UserResponseWithPositionsById:
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.to_change.user_id, need_positions=True)
            position = uow.positions.get_by_id(self.to_change.position_id)
            previous_position = user.positions[0] if user.positions else None
            if not previous_position:
                uow.users_positions.create(user.id, position.id)
                uow.users_history.add_new_position(user, position)
            elif previous_position != position:
                uow.users_positions.update(user.id, position.id)
                uow.users_history.change_position(user, previous_position, position)

            user = uow.users.refresh(user)

            user_response = UserResponseWithPositionsById.model_validate(
                user, from_attributes=True
            )
            return user_response
