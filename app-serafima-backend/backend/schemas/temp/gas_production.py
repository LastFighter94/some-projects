from schemas import ConfBaseModel


class GasProductionDTO(ConfBaseModel):
    investment_project_id: int
    monitoring_id: int
    category: str | None
    value: float | None
    comment: str | None


class GasProductionShortDTO(ConfBaseModel):
    category: str | None
    value: float | None
    comment: str | None


class GasProductionListResponse(ConfBaseModel):
    items: list[GasProductionShortDTO]
