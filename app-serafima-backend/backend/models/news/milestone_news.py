from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel
    from models.messages_assignments.messages import MessageModel


class MilestoneNewsModel(Base):
    __tablename__ = "milestone_news"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    primavera_pk: Mapped[str | None]
    operation_id: Mapped[str | None]
    project_code: Mapped[str | None]
    created_at: Mapped[datetime | None] = mapped_column(DateTime)
    name: Mapped[str | None]
    reason: Mapped[str | None]
    priority: Mapped[str | None]
    responsibility: Mapped[list[str] | None] = mapped_column(ARRAY(String(255)))
    message_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.messages.id", name="fk_oper_news_message_id", ondelete="CASCADE"
        )
    )

    invest_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            ondelete="SET NULL",
            name="fk_milestone_news_investment_project_id",
        ),
        nullable=True,
    )

    invest_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="milestone_news"
    )
    message: Mapped["MessageModel"] = relationship(
        "MessageModel", back_populates="milestone_news"
    )

    __table_args__ = (
        UniqueConstraint(
            "primavera_pk",
            name="primavera_pk_milestone___constrain",
        ),
        {"schema": "serafima"},
    )
