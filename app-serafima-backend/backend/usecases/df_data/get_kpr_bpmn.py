from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.kpr_bpmn import KPR_BPMNListResponse
from schemas.df.kpr_bpmn import KPR_BPMNResponse


@dataclass
class GetKPR_BPMNsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> KPR_BPMNListResponse:
        with self.uow_manager as uow:
            kpr_bpmns = uow.df_data.get_all_kpr_bpmns()
            result = [KPR_BPMNResponse.model_validate(x) for x in kpr_bpmns]
            return KPR_BPMNListResponse(data=result)
