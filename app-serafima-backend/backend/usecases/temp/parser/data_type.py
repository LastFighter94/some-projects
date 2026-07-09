from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.parser_data_type import ParserDataTypeListResponse
from schemas.temp.parser_data_type import ParserDataTypeResponse


@dataclass
class UploadDataTypeUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_type_name: str

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.parser_data_type.create_data_type(self.data_type_name)


@dataclass
class GetDataTypeUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> ParserDataTypeListResponse:
        with self.uow_manager as uow:
            data_types = uow.parser_data_type.get_data_types()
            pydantic_objs = [
                ParserDataTypeResponse.model_validate(x) for x in data_types
            ]
            return ParserDataTypeListResponse(data_types=pydantic_objs)


@dataclass
class DeleteDataTypeUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_type_id: int

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.parser_data_type.delete_data_type(self.data_type_id)


@dataclass
class UpdateDataTypeUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_type_id: int
    new_data_type_name: str

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.parser_data_type.update_data_type(
                self.data_type_id, self.new_data_type_name
            )
