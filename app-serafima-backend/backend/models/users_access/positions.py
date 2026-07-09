from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import ForeignKey
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.users_access.users import UserModel


class PositionModel(Base):
    """Должности пользователей"""

    __tablename__ = "positions"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(50), nullable=False, unique=True)
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)

    # relations
    users: Mapped[list["UserModel"]] = relationship(  # noqa
        back_populates="positions",
        secondary="serafima.users_positions",
        overlaps="users_positions",
    )
    users_positions: Mapped[list["UsersPositionsModel"]] = relationship(
        "UsersPositionsModel",
        back_populates="position",
        overlaps="users",
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"Position(ID: {self.id}, Name: {self.name})"


class UsersPositionsModel(Base):
    """
    Таблица многие-ко-многим для User <--> Position
    Будет добавлена проверка на количество должностей.
    Пока допускаем 1-ну должность
    """

    __tablename__ = "users_positions"

    user_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), primary_key=True
    )
    position_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.positions.id", ondelete="CASCADE"), primary_key=True
    )

    # relations
    user: Mapped["UserModel"] = relationship(
        "UserModel",
        back_populates="users_positions",
        overlaps="users,positions",
    )
    position: Mapped[PositionModel] = relationship(
        "PositionModel",
        back_populates="users_positions",
        overlaps="users,positions",
    )

    __table_args__ = {"schema": "serafima"}
