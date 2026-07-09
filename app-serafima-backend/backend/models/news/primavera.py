from datetime import datetime

from sqlalchemy import Integer
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import ODSBase


class IssueValue(ODSBase):
    __tablename__ = "issue_value"
    __table_args__ = {"schema": "df"}

    is_value_id: Mapped[int] = mapped_column(Integer, primary_key=True)
    is_id: Mapped[int]
    is_attrib_id: Mapped[int | None]
    is_value: Mapped[int | None]
    created: Mapped[datetime]
    is_row_id: Mapped[int | None]
    status: Mapped[int | None]


class IssueAttribute(ODSBase):
    __tablename__ = "issue_attribute"
    __table_args__ = {"schema": "df"}

    is_attrib_id: Mapped[int] = mapped_column(Integer, primary_key=True)
    is_attrib_name: Mapped[str]
    is_contract_version: Mapped[int]
