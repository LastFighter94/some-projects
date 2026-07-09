from datetime import date
from typing import Self

from pydantic import field_serializer
from pydantic import field_validator
from pydantic import model_validator

from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProjectShortResponse
from schemas.temp.mining.mining_inform_group import MiningInformGroupShortResponse


class MiningInformDataForm(ConfBaseModel):
    group_id: int | None = None
    investment_project_id: int | None = None
    bonus_indicators: str | None = None
    bonus_size: str | None = None
    unit_ism: str | None = None
    bonus_percentage: float | None = None
    plan: str | None = None
    fact: str | None = None
    completion_percentage: float | None = None
    responsible_user_1: str | None = None
    reasons_not_execution: str | None = None
    punishment_id_user: str | None = None
    percentage_reduction: float | None = None
    lessons_learned: str | None = None
    events_lessons_learned: str | None = None
    responsible_user_2: str | None = None
    validity_period_1: date | None = None
    compensatory_measures: str | None = None
    responsible_user_3: str | None = None
    validity_period_2: date | None = None
    note: str | None = None

    @field_validator("validity_period_1", "validity_period_2", mode="before")
    def convert_empty_string_to_none(cls, value):
        if value == "":
            return None
        return value

    @model_validator(mode="after")
    def validate_validity_periods(self) -> Self:
        if self.punishment_id_user:
            if self.validity_period_1 is None or self.validity_period_2 is None:
                raise ValueError(
                    "Если поле 'punishment_id_user' заполнено, тогда поля 'validity_period_1' и 'validity_period_2' тоже должны быть заполнены"
                )
        return self


class MiningInformDataResponse(ConfBaseModel):
    id: int
    group: MiningInformGroupShortResponse | None
    investment_project: InvestmentProjectShortResponse | None
    bonus_indicators: str | None
    bonus_size: str | None
    unit_ism: str | None
    bonus_percentage: float = 0
    plan: str | None
    fact: str | None
    completion_percentage: float = 0
    responsible_user_1: str | None
    reasons_not_execution: str | None
    punishment_id_user: str | None
    percentage_reduction: float = 0
    lessons_learned: str | None
    events_lessons_learned: str | None
    responsible_user_2: str | None
    validity_period_1: date | None
    compensatory_measures: str | None
    responsible_user_3: str | None
    validity_period_2: date | None
    note: str | None

    @field_serializer("validity_period_1")
    def serialize_validity_period_1(self, validity_period_1: date, _info):
        if validity_period_1:
            return validity_period_1.strftime("%d.%m.%Y")
        return None

    @field_serializer("validity_period_2")
    def serialize_validity_period_2(self, validity_period_2: date, _info):
        if validity_period_2:
            return validity_period_2.strftime("%d.%m.%Y")
        return None


class MiningInformDataListResponse(ConfBaseModel):
    data: list[MiningInformDataResponse]
