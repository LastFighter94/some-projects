from schemas import ConfBaseModel


class ParserDataTypeResponse(ConfBaseModel):
    id: int
    data_type_name: str
    description: str | None = None


class ParserDataTypeListResponse(ConfBaseModel):
    data_types: list[ParserDataTypeResponse]
