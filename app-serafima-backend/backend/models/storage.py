from sqlalchemy import BigInteger
from sqlalchemy import JSON
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class StorageModel(Base):
    __tablename__ = "storage"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(nullable=False, unique=True)
    data: Mapped[dict] = mapped_column(JSON, nullable=False)

    __table_args__ = {"schema": "serafima"}
