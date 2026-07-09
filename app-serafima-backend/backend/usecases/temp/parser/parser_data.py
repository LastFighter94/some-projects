from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ParserDataNotFoundError
from schemas.temp.parser_data import ParserDataListResponse
from schemas.temp.parser_data import ParserDataResponse


@dataclass
class GetParserDataUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_type_id: int | None = None
    investment_project_id: int | None = None
    monitoring_id: int | None = None

    def __call__(self):
        with self.uow_manager as uow:
            data = uow.parser_data.get_parser_data(
                self.data_type_id, self.investment_project_id, self.monitoring_id
            )
            pydantic_objs = [ParserDataResponse.model_validate(d) for d in data]
            return ParserDataListResponse(data=pydantic_objs)


@dataclass
class GetParserDataByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_id: int

    def __call__(self):
        with self.uow_manager as uow:
            data = uow.parser_data.get_parser_data_by_id(self.data_id)
            if not data:
                raise ParserDataNotFoundError
            pydantic_obj = ParserDataResponse.model_validate(data)
            return pydantic_obj
