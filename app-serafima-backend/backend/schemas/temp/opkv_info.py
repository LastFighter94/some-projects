from datetime import date
from datetime import datetime

from pydantic import Field

from schemas import ConfBaseModel
from schemas.general import convert_date
from schemas.general import convert_datetime
from schemas.projects.clusters import ClusterResponse
from schemas.projects.investment_project import InvestmentProject


class OPKVBaseData(ConfBaseModel):
    # Кластер
    cluster_id: int | None
    # Месторождение
    subsoil_area: str | None
    # Ответственный РП
    responsible_name: str | None
    # Проектный МВЗ (ОКВ)
    mvz_cd: str | None
    # Наименование МВЗ
    mvz_name: str | None
    # Начало СМР ПЛАН
    smr_start_plan: date | None
    # Начало СМР ФАКТ\ПРОГНОЗ
    smr_start_fact: date | None
    # Окончание СМР и ПНР (основные работы) ПЛАН
    smr_end_plan: date | None
    # Окончание СМР и ПНР (основные работы) ФАКТ\ПРОГНОЗ
    smr_end_fact: date | None
    # Переход на КО ПЛАН
    ko_transition_plan: date | None
    # Переход на КО ФАКТ\ПРОГНОЗ
    ko_transition_fact: date | None
    # Дата технологического запуска
    date_tech_start: date | None
    # Статус
    status: str | None
    # Признак отклонения от сроков
    deviation_cd: str | None
    # Дата с учетом сдвига
    date_deviation: date | None
    # влияние на исполнение ПП
    affect_is: bool | None
    # Проблемные вопросы
    issue_txt: str | None
    # Причины невыполнения
    issue_reason_txt: str | None
    # Последствия
    consequences_txt: str | None
    # Виновный
    delinquent: str | None
    # Меры воздействия
    sanctions: str | None
    # Компенсирующие мероприятия
    acts: str | None
    # Ответственный за мероприятия
    acts_responsible: str | None
    # Срок
    acts_dt: date | None
    # Ивест. проект
    investment_project_id: int | None


class OPKVUpsert(OPKVBaseData):
    pass


class OPKVResponse(OPKVBaseData):
    id: int
    investment_project_id: int | None = Field(exclude=True)
    investment_project: InvestmentProject | None
    created_at: datetime
    cluster_id: int | None = Field(exclude=True)
    cluster: ClusterResponse | None

    class Config:
        json_encoders = {
            datetime: convert_datetime,
            date: convert_date,
        }


class OPKVClusterResponse(ConfBaseModel):
    cluster: ClusterResponse
    deviation_plan: int = 0
    deviation_gap: int = 0
    deviation_vvl: int = 0


class OPKVListResponse(ConfBaseModel):
    data: list[OPKVResponse]


class OPKVClusterCountListResponse(ConfBaseModel):
    data: list[OPKVClusterResponse]


class OPKVFromFileResponse(ConfBaseModel):
    message: str = "Успешно импортировано %d записей!"
