from datetime import date
from datetime import datetime

from pydantic import Field

from enums.pp_product import Product
from schemas import ConfBaseModel
from schemas.general import convert_date
from schemas.general import convert_datetime
from schemas.projects.investment_project import InvestmentProject


class PPProductsData(ConfBaseModel):
    product: Product
    object_id: str
    investment_project_id: int


class PPProductsCreate(PPProductsData):
    pass


class PPProductsUpdate(ConfBaseModel):
    product: Product | None = None
    object_id: str | None = None
    investment_project_id: int | None = None


class PPProductsResponse(PPProductsData):
    id: int
    investment_project_id: int | None = Field(exclude=True)
    investment_project: InvestmentProject | None
    created_at: datetime

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }


class PPProductsListResponse(ConfBaseModel):
    data: list[PPProductsResponse]
