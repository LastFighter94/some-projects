from datetime import date
from datetime import datetime

from pydantic import Field
from pydantic import field_serializer

from schemas import ConfBaseModel
from schemas.general import convert_date
from schemas.general import convert_datetime
from schemas.projects.clusters import ClusterResponse
from schemas.projects.investment_project import InvestmentProject
from schemas.temp.monitoring_catalog import MonitoringCatalogResponse
from schemas.users.user import UserShortResponse


class GRRBaseData(ConfBaseModel):
    cluster_id: int | None
    season_id: int | None
    subsoil_area: str | None
    # Ссылка на КГИС
    kgis_url: str | None
    work_type_id: int | None
    # Объем работ
    work_amt: float | None
    status_id: int | None
    work_name_id: int | None
    # Ответственный
    responsible: str | None
    # Начало плана
    plan_start: date | None
    # Окончание плана
    plan_end: date | None
    # Начало факт
    fact_start: date | None
    # Окончание факт
    fact_end: date | None
    # Причины смещения
    lag_description: str | None
    # Год
    year: int | None
    # Значение за год
    value: float | None
    # Описание работ
    work_description: str | None
    monitoring_id: int | None
    investment_project_id: int | None
    created_by_id: int


class GRRStatusData(ConfBaseModel):
    name: str | None


class GRRSeasonData(ConfBaseModel):
    name: str | None


class GRRWorkTypeData(ConfBaseModel):
    name: str | None


class GRRWorkNameData(ConfBaseModel):
    name: str | None


class GRRCreate(GRRBaseData):
    pass


class GRRStatusCreate(GRRStatusData):
    pass


class GRRSeasonCreate(GRRSeasonData):
    pass


class GRRWorkTypeCreate(GRRWorkTypeData):
    pass


class GRRWorkNameCreate(GRRWorkNameData):
    pass


class GRRStatusResponse(GRRStatusData):
    id: int


class GRRSeasonResponse(GRRSeasonData):
    id: int


class GRRWorkTypeResponse(GRRWorkTypeData):
    id: int


class GRRWorkNameResponse(GRRWorkNameData):
    id: int


class GRRResponse(GRRBaseData):
    id: int
    investment_project_id: int | None = Field(exclude=True)
    cluster_id: int | None = Field(exclude=True)
    created_by_id: int | None = Field(exclude=True)
    monitoring_id: int | None = Field(exclude=True)
    status_id: int | None = Field(exclude=True)
    work_type_id: int | None = Field(exclude=True)
    work_name_id: int | None = Field(exclude=True)
    season_id: int | None = Field(exclude=True)

    investment_project: InvestmentProject | None
    created_at: datetime
    cluster: ClusterResponse | None
    created_by: UserShortResponse | None
    monitoring: MonitoringCatalogResponse | None
    status: GRRStatusResponse | None
    season: GRRSeasonResponse | None
    work_type: GRRWorkTypeResponse | None
    work_name: GRRWorkNameResponse | None

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }

    @field_serializer("value")
    def serialize_value(self, value: float | None, _info):
        if value:
            return round(value)
        return value


class GRRListResponse(ConfBaseModel):
    data: list[GRRResponse]


class GRRFromFileResponse(ConfBaseModel):
    uploaded: dict
    not_uploaded: dict
    monitoring: str
