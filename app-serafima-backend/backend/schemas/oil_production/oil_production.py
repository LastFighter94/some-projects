from decimal import Decimal

from schemas import ConfBaseModel


class OilProductionPlanDetail(ConfBaseModel):
    investment_project_id: int
    investment_project_name: str
    report_month: str
    total_value: Decimal
    monitoring: str
    product: str


class OilProductionPlanList(ConfBaseModel):
    data: list[OilProductionPlanDetail]


class OilProductionPlanMonitoring(ConfBaseModel):
    data: list[str]


class OilProductionFactDetail(ConfBaseModel):
    investment_project_id: int
    investment_project_name: str
    report_month: str
    total_value: Decimal


class OilProductionPortalDetail(ConfBaseModel):
    investment_project_id: int
    investment_project_name: str
    object_id: int
    report_date: str
    plan: Decimal
    fact: Decimal
    deviation: Decimal
    accum_plan: Decimal | None = None
    deviation_day: Decimal | None = None
    comment: str | None = None


class OilProductionFactList(ConfBaseModel):
    data: list[OilProductionFactDetail]


class OilProductionPortalList(ConfBaseModel):
    data: list[OilProductionPortalDetail]
