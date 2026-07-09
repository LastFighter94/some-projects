from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.projects.clusters import ClusterResponse
from schemas.projects.clusters import ClusterUpdate
from schemas.projects.clusters import InvProjectClusterUpdate
from schemas.projects.investment_project import InvestmentProjectShortResponse


@dataclass
class UpdateClusterUseCase:
    cluster_id: int
    to_update: ClusterUpdate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ClusterResponse:
        with self.uow_manager as uow:
            obj = uow.clusters.update(self.cluster_id, self.to_update)
            role_response = ClusterResponse.model_validate(obj, from_attributes=True)
            return role_response


@dataclass
class UpdateInvProjectClusterUseCase:
    to_update: InvProjectClusterUpdate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> InvestmentProjectShortResponse:
        with self.uow_manager as uow:
            uow.clusters.get_by_id(self.to_update.cluster_id)
            project = uow.invest_projects.get_by_id(self.to_update.invest_project_id)
            if not project:
                raise InvestProjectNotFound
            uow.invest_projects.update_inv_project_cluster_link(self.to_update)
            uow._session.refresh(project)
            inv_project_response = InvestmentProjectShortResponse.model_validate(
                project, from_attributes=True
            )
            return inv_project_response
