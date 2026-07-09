from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.messages_assignments.messages import MessageModel
    from models.users_access.users import UserModel


class ReadedMessagesModel(Base):
    __tablename__ = "readed_messages"

    id = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    user_sub: Mapped[str] = mapped_column(
        ForeignKey("serafima.users.sub", name="fk_user_sub", ondelete="CASCADE"),
        nullable=False,
    )
    message_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.messages.id", name="fk_message_id", ondelete="CASCADE"),
        nullable=True,
    )
    read_at: Mapped[datetime] = mapped_column(default=None)

    user: Mapped["UserModel"] = relationship(
        "UserModel", back_populates="readed_messages"
    )
    message: Mapped["MessageModel"] = relationship(
        "MessageModel", back_populates="readed_messages"
    )

    __table_args__ = {"schema": "serafima"}
