from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.projects.clusters import ClusterListResponse
from schemas.projects.clusters import ClusterResponse


@dataclass
class GetClusterListUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ClusterListResponse:
        with self.uow_manager as uow:
            model_objs = uow.clusters.get_all()
            pydantic_objs = [
                ClusterResponse.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return ClusterListResponse(clusters=pydantic_objs)


@dataclass
class GetClusterByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    cluster_id: int

    def __call__(self) -> ClusterResponse:
        with self.uow_manager as uow:
            obj = uow.clusters.get_by_id(self.cluster_id)
            cluster_response = ClusterResponse.model_validate(obj, from_attributes=True)
            return cluster_response
