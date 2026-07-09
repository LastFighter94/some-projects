from schemas import ConfBaseModel


class ClusterResponse(ConfBaseModel):
    id: int
    name: str


class ClusterListResponse(ConfBaseModel):
    clusters: list[ClusterResponse]


class ClusterCreate(ConfBaseModel):
    name: str


class ClusterUpdate(ConfBaseModel):
    name: str


class InvProjectClusterUpdate(ConfBaseModel):
    invest_project_id: int
    cluster_id: int
