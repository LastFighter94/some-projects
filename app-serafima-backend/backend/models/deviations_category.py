from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class DeviationsCategoryModel(Base):
    __tablename__ = "deviations_categories"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    category: Mapped[str] = mapped_column(String(255), nullable=False)
    parent_id: Mapped[int | None]

    __table_args__ = {"schema": "serafima"}
