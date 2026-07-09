from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.deviation_category import DeviationCategoryListRespose
from schemas.deviation_category import DeviationCategoryResponse


@dataclass
class GetDeviationCategoriesUseCase:
    uow_manager: SyncUnitOfWorkManager
    operation_id: int | None = None

    def __call__(self):
        with self.uow_manager as uow:
            categories = uow.deviation_categories.get_deviation_categories()

            pydantic_objs = [
                DeviationCategoryResponse.model_validate(x) for x in categories
            ]
            return DeviationCategoryListRespose(categories=pydantic_objs)
