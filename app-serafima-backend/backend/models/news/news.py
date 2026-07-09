from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.news import NewsStatusEnum

if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel


class NewsModel(Base):
    __tablename__ = "news"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    text: Mapped[str | None]
    author: Mapped[str] = mapped_column(String(255), nullable=False)
    is_urgent: Mapped[bool] = mapped_column(nullable=False, default=False)
    status: Mapped["NewsStatusEnum"] = mapped_column(
        String(255), nullable=False, default=NewsStatusEnum.WAITING_FOR_MODERATION
    )
    status_changed_at: Mapped[datetime | None] = mapped_column(DateTime, default=None)
    status_changed_by: Mapped[str | None] = mapped_column(String(255), nullable=True)
    is_deleted: Mapped[bool] = mapped_column(nullable=False, default=False)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=func.now(), onupdate=func.now()
    )

    invest_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            ondelete="SET NULL",
            name="fk_news_investment_project_id",
        ),
        nullable=True,
    )

    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="news"
    )

    __table_args__ = {"schema": "serafima"}
