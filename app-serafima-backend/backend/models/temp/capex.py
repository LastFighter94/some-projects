from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class CapexModel(Base):
    __tablename__ = "capex"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    source: Mapped[str] = mapped_column(String(255), default="capex_fact")
    category: Mapped[str | None] = mapped_column(String(255))
    monitoring: Mapped[str | None] = mapped_column(String(255))
    value: Mapped[float | None]

    __table_args__ = ({"schema": "temp"},)
