from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeletePositionFromUserUseCase:
    user_id: int
    position_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            user = uow.users.get_by_id(self.user_id)
            position = uow.positions.get_by_id(self.position_id)
            uow.users_positions.delete(self.user_id, self.position_id)
            uow.users_history.delete_position(user, position)
