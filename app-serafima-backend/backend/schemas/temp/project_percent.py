from schemas import ConfBaseModel
from schemas.projects.investment_project import InvestmentProjectShortResponse


class TemporarySolutionsDTO(ConfBaseModel):
    project_code: str | None
    name: str | None
    plan: str | None
    fact: str | None
    investment_project_id: int | None


class PirSmrDTO(ConfBaseModel):
    object_id: int | None
    project_code: str | None
    name: str | None
    mvz_object_id: int | None
    mvz: str | None
    mvz_project_id: str | None
    plan_pir: str | None
    fact_pir: str | None
    plan_mto: str | None
    fact_mto: str | None
    plan_smr: str | None
    fact_smr: str | None
    investment_project_id: int | None


class NomenclatureDataDTO(ConfBaseModel):
    name: str


class NomenclatureDataResponse(NomenclatureDataDTO):
    id: int


class MTODataDTO(ConfBaseModel):
    project_cd: str | None
    project_name: str | None
    mvz_object_id: int | None
    mvz: str | None
    mvz_cd: str | None
    meausure_unit_cd: str | None
    percent_plan: float | None
    percent_fact: float | None
    amount_plan: float | None
    amount_fact: float | None
    amount_total: float | None
    nomenclature_id: int | None
    investment_project_id: int | None


class MTODataFullDTO(ConfBaseModel):
    project_cd: str | None
    project_name: str | None
    mvz_object_id: int | None
    mvz: str | None
    mvz_cd: str | None
    meausure_unit_cd: str | None
    percent_plan: float | None
    percent_fact: float | None
    amount_plan: float | None
    amount_fact: float | None
    amount_total: float | None
    nomenclature: NomenclatureDataResponse | None
    investment_project: InvestmentProjectShortResponse | None


class MTODataResponse(MTODataFullDTO):
    id: int


class MTODataListResponse(ConfBaseModel):
    mto_data: list[MTODataResponse]
