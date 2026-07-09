from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.mining.mining_inform_data import MiningInformDataForm
from schemas.temp.mining.mining_inform_data import MiningInformDataResponse
from schemas.temp.mining.mining_inform_group import MiningInformGroupForm
from schemas.temp.mining.mining_inform_group import MiningInformGroupResponse
from schemas.users.user import AuthUser


@dataclass
class UpdateMiningInformGroupUseCase:
    uow_manager: SyncUnitOfWorkManager
    mining_inform_group_id: int
    update_data: MiningInformGroupForm
    user: AuthUser

    def __call__(self):
        with self.uow_manager as uow:
            user_id = uow.users.get_by_work_email(self.user.work_email).id
            mining_inform_group = uow.mining_inform.update_mining_inform_group(
                self.mining_inform_group_id, self.update_data, user_id
            )
            result = MiningInformGroupResponse.model_validate(mining_inform_group)
            return result


@dataclass
class UpdateMiningInformDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    mining_inform_data_id: int
    update_data: MiningInformDataForm

    def __call__(self):
        with self.uow_manager as uow:
            if self.update_data.group_id:
                uow.mining_inform.get_mining_inform_group_by_id(
                    self.update_data.group_id
                )
            if self.update_data.investment_project_id:
                uow.invest_projects.get_by_id(
                    self.update_data.investment_project_id, raise_exc=True
                )
            mining_inform_data = uow.mining_inform.update_mining_inform_data(
                self.mining_inform_data_id, self.update_data
            )
            result = MiningInformDataResponse.model_validate(mining_inform_data)
            return result
