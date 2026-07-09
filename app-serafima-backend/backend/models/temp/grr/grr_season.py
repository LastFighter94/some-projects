from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class GRRSeasonModel(Base):
    __tablename__ = "grr_season"
    __bind_key__ = "temp"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    # Диапазон год-год
    name: Mapped[str] = mapped_column(String, unique=True)

    __table_args__ = ({"schema": "temp"},)

    def __repr__(self):
        return f"GRRSeason({self.id=}, {self.created_at=}, {self.name=})"
