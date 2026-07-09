from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.kpr_bpmn import KPR_BPMNResponse
from schemas.df.kpr_bpmn import KPR_BPMNUpdate


@dataclass
class UpdateKPR_BPMNUseCase:
    uow_manager: SyncUnitOfWorkManager
    kpr_bpmn_id: int
    update_data: KPR_BPMNUpdate

    def __call__(self):
        with self.uow_manager as uow:
            project = None
            if self.update_data.created_by_id:
                created_user = uow.users.get_by_id(self.update_data.created_by_id)
                self.update_data.created_by_id = created_user.id
            if self.update_data.updated_by_id:
                updated_user = uow.users.get_by_id(self.update_data.updated_by_id)
                self.update_data.updated_by_id = updated_user.id
            if self.update_data.investment_project_id:
                project = uow.invest_projects.get_by_id(
                    self.update_data.investment_project_id
                )
                self.update_data.investment_project_id = project.id

            kpr_bpmn = uow.df_data.update_kpr_bpmn(self.kpr_bpmn_id, self.update_data)
            result = KPR_BPMNResponse.model_validate(kpr_bpmn)
            return result
