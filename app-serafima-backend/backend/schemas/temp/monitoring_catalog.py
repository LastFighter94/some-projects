from schemas import ConfBaseModel


class MonitoringCatalogBaseData(ConfBaseModel):
    monitoring_cd: str
    monitoring_num: int | None = None
    monitoring_year: int
    monitoring_abbr: str | None
    full_name: str
    category: str


class MonitoringCatalogCreate(ConfBaseModel):
    monitoring_cd: str
    monitoring_num: int | None = None
    monitoring_year: int
    monitoring_abbr: str | None
    category: str


class MonitoringCatalogResponse(ConfBaseModel):
    id: int
    full_name: str


class MonitoringCatalogListResponse(ConfBaseModel):
    data: list[MonitoringCatalogResponse]


class MonitoringCatalogDTO(ConfBaseModel):
    monitoring_cd: str
    monitoring_num: int | None = None
    monitoring_year: int
    full_name: str
    category: str
