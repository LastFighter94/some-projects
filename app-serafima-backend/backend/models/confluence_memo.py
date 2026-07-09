from datetime import datetime

from sqlalchemy import DateTime
from sqlalchemy import func
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import Base


class ConfluenceMemoModel(Base):
    __tablename__ = "confluence_memo"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    title: Mapped[str]
    subtitle: Mapped[str | None]
    members: Mapped[str] = mapped_column(nullable=True)
    discuss: Mapped[str] = mapped_column(nullable=True)
    other_para_content: Mapped[str] = mapped_column(nullable=True)
    table: Mapped[str] = mapped_column(nullable=True)
    image: Mapped[str] = mapped_column(nullable=True)
    link: Mapped[str]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    __table_args__ = (
        UniqueConstraint(
            "title",
            "subtitle",
            "link",
            name="confluence_memo_title_subtitle_link_unique",
        ),
        {"schema": "serafima"},
    )
