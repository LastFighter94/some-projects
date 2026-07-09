from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import Enum as SaEnum
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from enums.check_comment_status import CheckCommentStatus


if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel
    from models.temp.direction import DirectionModel


class ProblemQuestionsModel(Base):
    __tablename__ = "problem_questions"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    problem: Mapped[str | None]
    reason: Mapped[str | None]
    consequence: Mapped[str | None]
    guilty: Mapped[str | None]
    measures_of_influence: Mapped[str | None]
    compensation_events: Mapped[str | None]
    responsible: Mapped[str | None]
    deadline: Mapped[str | None]
    comment_deadline: Mapped[str | None]
    check_comment: Mapped[CheckCommentStatus | None] = mapped_column(
        SaEnum(CheckCommentStatus, native_enum=False, validate_strings=True),
        nullable=True,
    )

    created_at: Mapped[str] = mapped_column(DateTime, server_default=func.now())
    created_by_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="SET NULL"), nullable=True
    )

    updated_at: Mapped[str] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    updated_by_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="SET NULL"), nullable=True
    )

    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        "InvestmentProjectModel", foreign_keys=[investment_project_id]
    )

    direction_id: Mapped[int] = mapped_column(
        ForeignKey("temp.direction.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    direction: Mapped["DirectionModel"] = relationship(  # noqa
        "DirectionModel", foreign_keys=[direction_id]
    )

    __table_args__ = {"schema": "serafima"}
