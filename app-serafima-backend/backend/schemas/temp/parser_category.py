from schemas import ConfBaseModel


class ParserCategoryResponse(ConfBaseModel):
    id: int
    category_name: str


class ParserCategoryListResponse(ConfBaseModel):
    categories: list[ParserCategoryResponse]
