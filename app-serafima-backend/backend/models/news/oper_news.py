from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.news import OperNewsSourceEnum

if TYPE_CHECKING:
    from models.messages_assignments.messages import MessageModel
    from models.messages_assignments.assignments import AssignmentModel
    from models.projects.investment_projects import InvestmentProjectModel


class OperNewsModel(Base):
    __tablename__ = "oper_news"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    source: Mapped[OperNewsSourceEnum] = mapped_column(
        postgresql.ENUM(
            OperNewsSourceEnum,
            values_callable=lambda x: [e.value for e in x],
            schema="serafima",
        )
    )
    primavera_pk: Mapped[str | None]
    is_critical: Mapped[bool] = mapped_column(default=False)
    created_at: Mapped[datetime | None] = mapped_column(DateTime)
    title: Mapped[str] = mapped_column(String(255))
    content: Mapped[str | None]
    source_url: Mapped[str] = mapped_column(String(255))

    message_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.messages.id", name="fk_oper_news_message_id", ondelete="CASCADE"
        )
    )
    assignment_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.assignments.id",
            name="fk_oper_news_assignment_id",
            ondelete="CASCADE",
        )
    )
    invest_project_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "serafima.investment_projects.id",
            ondelete="SET NULL",
            name="fk_oper_news_investment_project_id",
        ),
        nullable=True,
    )

    message: Mapped["MessageModel"] = relationship(
        "MessageModel", back_populates="oper_news"
    )
    assignment: Mapped["AssignmentModel"] = relationship(
        "AssignmentModel", back_populates="oper_news"
    )
    invest_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel", back_populates="oper_news"
    )

    __table_args__ = (
        UniqueConstraint(
            "primavera_pk",
            name="primavera_pk___constrain",
        ),
        {"schema": "serafima"},
    )
