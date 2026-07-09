from schemas import ConfBaseModel


class DeviationCategoryResponse(ConfBaseModel):
    id: int
    category: str
    parent_id: int | None


class DeviationCategoryListRespose(ConfBaseModel):
    categories: list[DeviationCategoryResponse]
