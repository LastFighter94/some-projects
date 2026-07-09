from schemas import ConfBaseModel


class ConfluenceMemoResponse(ConfBaseModel):
    title: str
    subtitle: str | None
    members: str | None
    discuss: str | None
    table: str | None
    image: str | None
    link: str


class ConfluenceMemoListResponse(ConfBaseModel):
    confluence_memo: list[ConfluenceMemoResponse]


class ConfluenceMemoDTO(ConfBaseModel):
    title: str
    subtitle: str | None
    members: str | None
    discuss: str | None
    table: str | None
    image: str | None
    link: str
