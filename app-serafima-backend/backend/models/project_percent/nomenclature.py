from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class NomenclatureModel(Base):
    __tablename__ = "nomenclature"
    __bind_key__ = "serafima"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str | None] = mapped_column(String, unique=True)

    __table_args__ = ({"schema": "serafima"},)

    def __repr__(self):
        return f"Nomenclature({self.id=}, {self.name=})"
