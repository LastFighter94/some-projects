from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.temp.parser_category import ParserCategoryListResponse
from schemas.temp.parser_category import ParserCategoryResponse


@dataclass
class UploadParserCategoryUseCase:
    uow_manager: SyncUnitOfWorkManager
    parser_category_name: str

    def __call__(self):
        with self.uow_manager as uow:
            uow.parser_category.create_parser_category(self.parser_category_name)


@dataclass
class GetParserCategoryUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            categories = uow.parser_category.get_parser_categories()
            pydantic_objs = [
                ParserCategoryResponse.model_validate(x) for x in categories
            ]
            return ParserCategoryListResponse(categories=pydantic_objs)


@dataclass
class DeleteParserCategoryUseCase:
    uow_manager: SyncUnitOfWorkManager
    parser_category_id: int

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.parser_category.delete_parser_category(self.parser_category_id)


@dataclass
class UpdateParserCategoryUseCase:
    uow_manager: SyncUnitOfWorkManager
    parser_category_id: int
    new_parser_category_name: str

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.parser_category.update_parser_category(
                self.parser_category_id, self.new_parser_category_name
            )
