from datetime import datetime

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProjectShortResponse
from schemas.temp.monitoring_catalog import MonitoringCatalogResponse
from schemas.temp.parser_category import ParserCategoryResponse
from schemas.temp.parser_data_type import ParserDataTypeResponse
from schemas.users.user import UserShortResponse


class ParserDataCapexInfoResponse(ConfBaseModel):
    created_at: datetime | None
    updated_by: UserShortResponse | None


class ParserDataResponse(ConfBaseModel):
    id: int
    investment_project_id: int | None
    date: str | None
    value: float
    created_at: datetime
    monitoring_id: int
    type_id: int
    category_id: int


class ParserDataFullResponse(ConfBaseModel):
    id: int
    investment_project: InvestmentProjectShortResponse
    date: str | None
    value: float
    created_at: datetime
    monitoring: MonitoringCatalogResponse
    type: ParserDataTypeResponse
    category: ParserCategoryResponse


class ParserDataCapexStructureResponse(ConfBaseModel):
    id: int
    investment_project: InvestmentProjectShortResponse
    date: str | None
    value: float
    start_value: float
    end_value: float
    created_at: datetime
    monitoring: MonitoringCatalogResponse
    type: ParserDataTypeResponse
    category: ParserCategoryResponse


class ParserDataListResponse(ConfBaseModel):
    data: list[ParserDataResponse]
    info: ParserDataCapexInfoResponse


class ParserDataFullListResponse(ConfBaseModel):
    data: list[ParserDataFullResponse]
    info: ParserDataCapexInfoResponse


class ParserDataCapexStructureFullListResponse(ConfBaseModel):
    data: list[ParserDataCapexStructureResponse]
    info: ParserDataCapexInfoResponse


class ParserDataDTO(ConfBaseModel):
    investment_project_id: int | None
    date: str | None
    value: float
    type_id: int
    category_id: int
    monitoring_id: int
    updated_by_id: int | None


class GraphPassportUnFromFileResponse(ConfBaseModel):
    message: list[str] = []


class NPVFCFFromFileResponse(ConfBaseModel):
    message: list[str] = []
