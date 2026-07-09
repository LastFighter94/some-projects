from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.fa_parser_data import FAParserDataListResponse
from schemas.temp.fa_parser_data import FAParserDataResponse

ALLOWED_EXTENSIONS = {".xlsx", ".xls"}


@dataclass
class GetFAParserDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    endpoint_code: str | None
    investment_project_id: int | None
    monitoring_id: int | None

    def __call__(self):
        with self.uow_manager as uow:
            fa_parser_data = uow.fa_parser_data.get_parser_data(
                self.monitoring_id, self.investment_project_id, self.endpoint_code
            )
            pydantic_objs = [
                FAParserDataResponse.model_validate(obj) for obj in fa_parser_data
            ]
            return FAParserDataListResponse(items=pydantic_objs)
