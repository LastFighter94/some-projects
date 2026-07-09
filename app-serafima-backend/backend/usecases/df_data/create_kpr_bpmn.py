from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.kpr_bpmn import KPR_BPMNCreate
from schemas.df.kpr_bpmn import KPR_BPMNResponse


@dataclass
class CreateKPR_BPMNUseCase:
    uow_manager: SyncUnitOfWorkManager
    creation_data: KPR_BPMNCreate

    def __call__(self):
        with self.uow_manager as uow:
            project = None
            if self.creation_data.created_by_id:
                created_user = uow.users.get_by_id(self.creation_data.created_by_id)
                self.creation_data.created_by_id = created_user.id
            if self.creation_data.updated_by_id:
                updated_user = uow.users.get_by_id(self.creation_data.updated_by_id)
                self.creation_data.updated_by_id = updated_user.id
            if self.creation_data.investment_project_id:
                project = uow.invest_projects.get_by_id(
                    self.creation_data.investment_project_id
                )
                self.creation_data.investment_project_id = project.id

            kpr_bpmn = uow.df_data.create_kpr_bpmn(self.creation_data)
            result = KPR_BPMNResponse.model_validate(kpr_bpmn)
            return result
