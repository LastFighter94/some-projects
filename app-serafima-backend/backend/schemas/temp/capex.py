from schemas import ConfBaseModel


class CapexResponse(ConfBaseModel):
    id: int
    source: str
    category: str
    monitoring: str | None
    value: float | None


class CapexDTO(ConfBaseModel):
    source: str
    category: str
    monitoring: str | None
    value: float | None
