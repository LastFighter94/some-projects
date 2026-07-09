from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import func
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship

if TYPE_CHECKING:
    from parser_data_type import ParserDataTypeModel
    from parser_category import ParserCategoryModel
    from monitoring_catalog import MonitoringCatalogModel
    from models.users_access.users import UserModel

from database import Base


class ParserDataModel(Base):
    __tablename__ = "parser_data"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    investment_project_id: Mapped[int | None]
    date: Mapped[str | None]
    value: Mapped[float | None]
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
    updated_by_id: Mapped[int | None] = mapped_column(
        ForeignKey("serafima.users.id", name="parser_data_user_id_fkey")
    )

    monitoring_id: Mapped[int | None] = mapped_column(
        ForeignKey(
            "temp.monitoring_catalog.id",
            name="parser_data_monitoring_id_fkey",
        )
    )
    type_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.parser_data_type.id", name="parser_data_type_id_fkey")
    )
    category_id: Mapped[int | None] = mapped_column(
        ForeignKey("temp.parser_category.id", name="parser_data_category_id_fkey")
    )

    monitoring: Mapped["MonitoringCatalogModel"] = relationship(
        "MonitoringCatalogModel", back_populates="parser_data"
    )
    parser_data_type: Mapped["ParserDataTypeModel"] = relationship(
        "ParserDataTypeModel", back_populates="parser_data"
    )
    parser_category: Mapped["ParserCategoryModel"] = relationship(
        "ParserCategoryModel", back_populates="parser_data"
    )
    updated_by: Mapped["UserModel"] = relationship(
        "UserModel", back_populates="parser_data"
    )

    __table_args__ = {"schema": "temp"}
