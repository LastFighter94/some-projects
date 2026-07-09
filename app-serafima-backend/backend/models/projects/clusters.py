from typing import List

from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class ClusterModel(Base):
    """Модель для объединения Инвест. проектов в кластеры или группы"""

    __tablename__ = "clusters"

    # fields
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255), unique=True)

    investment_projects: Mapped[List["InvestmentProjectModel"]] = relationship(  # noqa
        back_populates="cluster"
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"Cluster(ID: {self.id}, name: {self.name})"
