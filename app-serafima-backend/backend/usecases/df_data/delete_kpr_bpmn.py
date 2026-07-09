from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeleteKPR_BPMNUseCase:
    uow_manager: SyncUnitOfWorkManager
    kpr_bpmn_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.df_data.delete_kpr_bpmn(self.kpr_bpmn_id)
