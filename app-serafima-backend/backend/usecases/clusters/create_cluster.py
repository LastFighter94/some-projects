from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.projects.clusters import ClusterCreate
from schemas.projects.clusters import ClusterResponse


@dataclass
class CreateClusterUseCase:
    to_create: ClusterCreate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ClusterResponse:
        with self.uow_manager as uow:
            obj = uow.clusters.create(self.to_create)
            cluster_response = ClusterResponse.model_validate(obj, from_attributes=True)
            return cluster_response
