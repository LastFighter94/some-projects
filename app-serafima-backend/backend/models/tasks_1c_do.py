from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import UniqueConstraint
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base

if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel


class Tasks1CDoModel(Base):
    __tablename__ = "tasks_1c_do"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    author: Mapped[str | None] = mapped_column(String(255))
    executor: Mapped[str | None] = mapped_column(String(255))
    delegated_by: Mapped[str | None] = mapped_column(String(255))
    task_title: Mapped[str | None]
    task_description: Mapped[str | None] = mapped_column(Text())
    report: Mapped[str | None]
    deadline: Mapped[datetime | None] = mapped_column(DateTime)
    creation_date: Mapped[datetime | None] = mapped_column(DateTime)
    completion_date: Mapped[datetime | None] = mapped_column(DateTime)
    state: Mapped[str]
    link: Mapped[str | None]
    main_task_link: Mapped[str | None]
    organization: Mapped[str | None]
    document_type: Mapped[str | None]
    document_kind: Mapped[str | None]
    project_code: Mapped[str | None]
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )

    investment_project_id: Mapped[int | None] = mapped_column(
        BigInteger,
        ForeignKey(
            "serafima.investment_projects.id",
            name="fk_tasks_1c_do__investment_project_id",
        ),
    )

    investment_project: Mapped["InvestmentProjectModel"] = relationship(
        "InvestmentProjectModel",
        back_populates="tasks_1c_do",
        foreign_keys=[investment_project_id],
    )

    __table_args__ = (
        UniqueConstraint("link", name="tasks_1c_do__constrain"),
        {"schema": "serafima"},
    )
