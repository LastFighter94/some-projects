from datetime import datetime
from enum import StrEnum

from sqlalchemy import BigInteger
from sqlalchemy import Boolean
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy import Uuid
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base


class DFType(StrEnum):
    DF_01 = "df01"
    DF_02 = "df02"
    DF_03 = "df03"
    DF_03_PLAN = "df03_plan"
    DF_04 = "df04"
    DF_06 = "df06"
    DF_07 = "df07"
    DF_08 = "df08"
    DF_16 = "df16"


class DFDataModel(Base):
    """Модель для хранения общей информации о различных ДФ"""

    __tablename__ = "df_data"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    df_type: Mapped[DFType] = mapped_column(
        postgresql.ENUM(
            DFType, values_callable=lambda x: [e.value for e in x], schema="serafima"
        )
    )
    uuid: Mapped[str] = mapped_column(Uuid)
    version: Mapped[int] = mapped_column(Integer)
    df_created_by: Mapped[str] = mapped_column(String)
    df_created: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    start_period: Mapped[int] = mapped_column(Integer)
    plan_type: Mapped[str] = mapped_column(String)
    is_approved: Mapped[bool] = mapped_column(Boolean)
    comment: Mapped[str] = mapped_column(String, nullable=True)

    df_plan_info_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.df_plan_info.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    df_plan_info: Mapped["DFPlanInfoModel"] = relationship(  # noqa
        back_populates="df_datas"
    )

    __table_args__ = (
        UniqueConstraint(
            "df_type",
            "uuid",
            "plan_type",
            name="df_type__uuid__constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"{self.id=}, {self.df_type=}, {self.uuid=}"
