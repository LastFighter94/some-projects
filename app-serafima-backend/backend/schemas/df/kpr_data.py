from datetime import datetime

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProject


class KPRData(ConfBaseModel):
    """Структура для хранения данных о КПР"""

    operation_name: str = ""
    end_plan_dt: datetime = datetime.now()
    operation_status: str | None = None
    investment_project: InvestmentProject | None = None


class KPRDataUpsert(KPRData):
    row_id: int = 0


class KPRDataResponse(KPRData):
    updated_at: datetime
    id: int


class KPRDataListResponse(ConfBaseModel):
    kpr_data: list[KPRDataResponse]
