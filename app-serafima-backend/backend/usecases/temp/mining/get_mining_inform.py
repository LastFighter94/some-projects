from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.mining.mining_inform_data import MiningInformDataListResponse
from schemas.temp.mining.mining_inform_data import MiningInformDataResponse
from schemas.temp.mining.mining_inform_group import MiningInformGroupListResponse
from schemas.temp.mining.mining_inform_group import MiningInformGroupResponse


@dataclass
class GetMiningInformGroupsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> MiningInformGroupListResponse:
        with self.uow_manager as uow:
            mining_inform_groups = uow.mining_inform.get_all_mining_inform_groups()
            result = [
                MiningInformGroupResponse.model_validate(x)
                for x in mining_inform_groups
            ]
            return MiningInformGroupListResponse(data=result)


@dataclass
class GetMiningInformDatasUseCase:
    uow_manager: SyncUnitOfWorkManager
    mining_data_id: int | None = None
    investment_project_id: int | None = None

    def __call__(self) -> MiningInformDataListResponse:
        with self.uow_manager as uow:
            if self.mining_data_id is not None:
                mining_inform_datas = uow.mining_inform.get_mining_inform_data_by_id(
                    self.mining_data_id
                )
            else:
                mining_inform_datas = uow.mining_inform.get_all_mining_inform_datas(
                    investment_project_id=self.investment_project_id
                )
            result = [
                MiningInformDataResponse.model_validate(x) for x in mining_inform_datas
            ]
            return MiningInformDataListResponse(data=result)
