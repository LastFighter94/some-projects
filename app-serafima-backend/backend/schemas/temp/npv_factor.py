from schemas import ConfBaseModel


class NPVFactorDTO(ConfBaseModel):
    investment_project_id: int
    monitoring_version: str | None
    product: str
    npv_approve: float | None
    npv_predict: float | None
    components: float | None
    capex_infra: float | None
    opex_thionol: float | None
    thionol_growth: float | None
    capex_drilling: float | None
    ndd: float | None
    ndpi: float | None
    macro_params: float | None
    extraction: float | None
    other: float | None
    npv_approve_burn: float | None
