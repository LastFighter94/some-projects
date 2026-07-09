from enums.news import NewsStatusEnum
from schemas import ConfBaseModel


class NewsCreate(ConfBaseModel):
    text: str | None
    author: str | None
    is_urgent: bool


class NewsResponse(NewsCreate):
    id: int
    invest_project_id: int | None
    news_status: NewsStatusEnum


class NewsListResponse(ConfBaseModel):
    news: list[NewsResponse]


class NewsCount(ConfBaseModel):
    count: int


class NewsUpdate(NewsCreate):
    pass
