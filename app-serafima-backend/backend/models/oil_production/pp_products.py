from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


if TYPE_CHECKING:
    from models.projects.investment_projects import InvestmentProjectModel


class PPProductsModel(Base):
    __tablename__ = "pp_products_objects"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    # Наименование продукта
    product: Mapped[str | None]
    # Идентификатор объекта на производственном портале
    object_id: Mapped[str | None]

    # Инвест. проект
    investment_project_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        foreign_keys=[investment_project_id],
        uselist=False,
        lazy="selectin",
    )

    __table_args__ = ({"schema": "serafima"},)

    def __repr__(self):
        return f"PPProductsModel({self.id=}, {self.created_at=}, {self.investment_project_id=}, {self.product=}, {self.object_id=})"
