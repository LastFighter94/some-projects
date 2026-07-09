from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

if TYPE_CHECKING:
    from models.temp.parser_data import ParserDataModel

from database import Base


class ParserCategoryModel(Base):
    __tablename__ = "parser_category"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    category_name: Mapped[str] = mapped_column(String(255))

    parser_data: Mapped["ParserDataModel"] = relationship(
        "ParserDataModel", back_populates="parser_category"
    )

    __table_args__ = {"schema": "temp"}
