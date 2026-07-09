from datetime import date
from typing import List

from sqlalchemy import BigInteger
from sqlalchemy import Date
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import JSON
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from models.df.df_data import DFType


class DFPlanInfoModel(Base):
    """
    Модель для хранения плана ДФ для календаря
    """

    __tablename__ = "df_plan_info"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    df_type: Mapped[DFType] = mapped_column(
        postgresql.ENUM(
            DFType, values_callable=lambda x: [e.value for e in x], schema="serafima"
        )
    )
    deadline: Mapped[date] = mapped_column(Date, default=func.now())
    description: Mapped[str] = mapped_column(String, nullable=True)
    source_department: Mapped[str] = mapped_column(String, nullable=True)
    responsible_users: Mapped[dict] = mapped_column(JSON, nullable=True)

    df_datas: Mapped[List["DFDataModel"]] = relationship(  # noqa
        back_populates="df_plan_info",
        lazy="selectin",
    )

    calendar_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.calendar.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    calendar: Mapped["CalendarModel"] = relationship(  # noqa
        back_populates="df_plan_catalogs"
    )

    __table_args__ = (
        UniqueConstraint(
            "df_type",
            "deadline",
            "description",
            name="df_plan_uniq_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"DFPlanInfo(ID={self.id}, {self.deadline=}, {self.description})"
