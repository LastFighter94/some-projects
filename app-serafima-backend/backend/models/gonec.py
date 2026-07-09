from sqlalchemy import BigInteger
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class GonecModel(Base):
    __tablename__ = "gonec"
    __table_args__ = {"schema": "serafima"}

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    mail_id: Mapped[int] = mapped_column(default=0)
    telegram_id: Mapped[int] = mapped_column(default=0)
