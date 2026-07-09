from schemas import ConfBaseModel


class Storage(ConfBaseModel):
    name: str
    data: dict
