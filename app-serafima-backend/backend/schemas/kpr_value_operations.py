from schemas import ConfBaseModel


class KPRValueOperationDetail(ConfBaseModel):
    investment_project_id: int
    investment_project_name: str
    operation_name: str
    started_plan: str | None = None
    finished_plan: str | None = None
    started_fact: str | None = None
    finished_fact: str | None = None
    status: str | None = None


class KPRValueOperationList(ConfBaseModel):
    data: list[KPRValueOperationDetail]
