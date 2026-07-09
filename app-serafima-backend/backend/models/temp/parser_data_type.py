from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

if TYPE_CHECKING:
    from models.temp.parser_data import ParserDataModel

from database import Base


class ParserDataTypeModel(Base):
    __tablename__ = "parser_data_type"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    data_type_name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str | None]

    parser_data: Mapped["ParserDataModel"] = relationship(
        "ParserDataModel", back_populates="parser_data_type"
    )

    __table_args__ = {"schema": "temp"}
