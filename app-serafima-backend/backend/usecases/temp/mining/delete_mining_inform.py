from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteMiningInformGroupUseCase:
    uow_manager: SyncUnitOfWorkManager
    mining_inform_group_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.mining_inform.delete_mining_inform_group(self.mining_inform_group_id)


@dataclass
class DeleteMiningInformDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    mining_inform_data_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.mining_inform.delete_mining_inform_data(self.mining_inform_data_id)
