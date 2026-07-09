from datetime import datetime

from sqlalchemy import BigInteger
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy import String
from sqlalchemy import UniqueConstraint
from sqlalchemy import Uuid
from sqlalchemy.dialects import postgresql
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

from database import Base
from models.calendar.calendar import CalendarModel
from models.df.df_data import DFDataModel
from models.df.df_data import DFType


class DFCatalogModel(Base):
    """
    Модель для хранения пользовательского справочника форм DF
    на основе общих данных DF из внешней БД
    """

    __tablename__ = "df_catalog"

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
    row_df_data_uuid: Mapped[str] = mapped_column(Uuid)

    # Ссылка на периодически обновляемый локальный ДФ
    row_df_data: Mapped[DFDataModel] = relationship(  # noqa
        DFDataModel,
        primaryjoin="and_(DFCatalogModel.row_df_data_uuid == DFDataModel.uuid, DFCatalogModel.df_type == DFDataModel.df_type)",
        foreign_keys=[df_type, row_df_data_uuid],
        uselist=False,
        lazy="selectin",
    )

    calendar_id: Mapped[int] = mapped_column(
        ForeignKey("serafima.calendar.id", ondelete="SET NULL"),
        nullable=True,
        default=None,
    )

    calendar: Mapped["CalendarModel"] = relationship(back_populates="df_catalogs")

    name: Mapped[str] = mapped_column(String, nullable=True)

    plan_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    fact_date: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)

    # Дата генерации статического отчета для ДФ
    report_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=True
    )

    __table_args__ = (
        UniqueConstraint(
            "df_type",
            "row_df_data_uuid",
            name="df_catalog__type_uuid_constraint",
        ),
        {"schema": "serafima"},
    )

    def __repr__(self):
        return f"DFCatalog(UUID={self.row_df_data_uuid}, row_df={self.row_df_data})"
