from schemas import ConfBaseModel


class WellPadOperationStatus(ConfBaseModel):
    name: str
    project_code: str
    plan: float | None
    fact: float | None
    mvz_code: str | None = None
    tree_gant_id: int | None = None


class GeologicTrafficLightItem(ConfBaseModel):
    type: str
    status: str


class WellPadStatus(ConfBaseModel):
    name: str
    project_code: str
    mvz_code: str | None
    tree_gant_id: int
    operations: list[WellPadOperationStatus]
    geologic_traffic_light: list[GeologicTrafficLightItem]


class WellPadsStatus(ConfBaseModel):
    data: list[WellPadStatus]
