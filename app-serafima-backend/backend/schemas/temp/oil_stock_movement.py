from datetime import date
from datetime import datetime

from models.temp.oil_stock_movement import DataType
from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProject
from schemas.users.user import UserShortResponse


class OilStockMovementBaseData(ConfBaseModel):
    action_date: date
    data_type: DataType
    p1: float = 0
    p2: float = 0
    p3: float = 0
    p4: float = 0
    summ: float = 0
    investment_project: InvestmentProject
    category: str


class OilStockMovementUpsert(OilStockMovementBaseData):
    pass


class OilStockMovementInfo(ConfBaseModel):
    created_at: datetime | None
    updated_by: UserShortResponse | None


class OilStockMovementResponse(ConfBaseModel):
    created_at: datetime
    date: date
    product_type: DataType
    p1: float = 0
    p2: float = 0
    p3: float = 0
    p4: float = 0
    total: float = 0
    investment_project: InvestmentProject
    id: int
    category: str


class OilStockMovementListResponse(ConfBaseModel):
    osm_data: list[OilStockMovementResponse]
    info: OilStockMovementInfo


class OilStockMovementFromFileResponse(ConfBaseModel):
    message: str = "Успешно импортировано %d записей!"
