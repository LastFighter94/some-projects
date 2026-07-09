from datetime import datetime

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProject
from schemas.users.user import UserShortResponse


class KPR_BPMNData(ConfBaseModel):
    """Структура для хранения данных о КПР-BPMN"""

    xml_txt: str
    version_id: int
    timeline_from: str | None = None
    timeline_to: str | None = None
    created_by: UserShortResponse | None
    updated_by: UserShortResponse | None
    investment_project: InvestmentProject | None = None
    created_at: datetime | None
    updated_at: datetime | None


class KPR_BPMNCreate(ConfBaseModel):
    xml_txt: str
    version_id: int
    timeline_from: str | None = None
    timeline_to: str | None = None
    updated_by_id: int | None = None
    created_by_id: int | None = None
    investment_project_id: int | None = None


class KPR_BPMNUpdate(ConfBaseModel):
    xml_txt: str | None = None
    version_id: int | None = None
    timeline_from: str | None = None
    timeline_to: str | None = None
    updated_by_id: int | None = None
    created_by_id: int | None = None
    investment_project_id: int | None = None


class KPR_BPMNResponse(KPR_BPMNData):
    id: int


class KPR_BPMNListResponse(ConfBaseModel):
    data: list[KPR_BPMNResponse]
