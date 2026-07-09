from schemas import ConfBaseModel


class TotalProductionResponse(ConfBaseModel):
    investment_project_id: int | None
    investment_project_name: str | None
    category: str | None
    monitoring_version: str | None
    month_year: str | None
    value: float | None
    deposit: str | None


class TotalProductionListResponse(ConfBaseModel):
    items: list[TotalProductionResponse]


class SubsoilTotalProductionSum(ConfBaseModel):
    investment_project_id: int | None
    investment_project_name: str | None
    monitoring_version: str | None
    category: str | None
    sum: float | None
    month_year: str | None


class SubsoilTotalProductionSumList(ConfBaseModel):
    items: list[SubsoilTotalProductionSum]


class TotalProductionDTO(ConfBaseModel):
    investment_project_id: int | None
    monitoring_version: str | None
    month_year: str | None
    value: float | None
    category: str | None
    deposit: str | None
