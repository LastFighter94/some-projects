from schemas import ConfBaseModel


class LandAllotmentDTO(ConfBaseModel):
    investment_project_id: int | None
    status: str | None
    organization: str | None
    operation_name: str | float | None
    mvz_code: str | float | None
    rental_agreement: str | float | None
