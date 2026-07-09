from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class KPR_BPMNModel(Base):
    """Модель Карты принятия решений - BPMN"""

    __tablename__ = "kpr_bpmn_data"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)

    xml_txt: Mapped[str] = mapped_column(Text, nullable=False)
    version_id: Mapped[int] = mapped_column(Integer, nullable=False)

    timeline_from: Mapped[str] = mapped_column(String, nullable=True, default=None)
    timeline_to: Mapped[str] = mapped_column(String, nullable=True, default=None)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=func.now(),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        onupdate=func.now(),
    )
    created_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE")
    )
    created_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[created_by_id]
    )
    updated_by_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.users.id", ondelete="CASCADE"), nullable=True
    )
    updated_by: Mapped["UserModel"] = relationship(  # noqa
        "UserModel", foreign_keys=[updated_by_id]
    )
    investment_project_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.investment_projects.id", ondelete="CASCADE"),
        nullable=True,
        default=None,
    )
    investment_project: Mapped["InvestmentProjectModel"] = relationship(  # noqa
        "InvestmentProjectModel", foreign_keys=[investment_project_id]
    )

    __table_args__ = {"schema": "serafima"}

    def __repr__(self):
        return f"KPR_BPMNModel({self.id=}, {self.created_by=}, {self.updated_by=})"
