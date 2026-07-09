from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class DirectionModel(Base):
    """Модель справочника Направления"""

    __tablename__ = "direction"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    title: Mapped[str] = mapped_column(String, nullable=False, unique=True)

    is_archived: Mapped[bool] = mapped_column(Boolean, nullable=True, default=False)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=func.now(),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        onupdate=func.now(),
    )
    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE")
    )
    created_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[created_by_id]
    )
    updated_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), nullable=True
    )
    updated_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[updated_by_id]
    )

    __table_args__ = {"schema": "temp"}

    def __repr__(self):
        return f"DirectionModel({self.id=}, {self.title=}, {self.is_archived=})"
