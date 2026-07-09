from datetime import date
from enum import IntEnum

from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Table
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column

from database import MDMBase
from database import ods_metadata_obj


class DF16Attrib(IntEnum):
    DF_NAME = 5
    MVZ_CODE = 21
    MVZ_NAME = 22
    PROJECT_CODE = 27


df16_value_table = Table(
    "df16_value",
    ods_metadata_obj,
    Column("df16_value_id", Integer, primary_key=True),
    Column("df16_row_id", Integer),
    Column("df16_value", String),
    Column("df16_attrib_id", Integer),
    schema="df",
)


class MDMGanttTree(MDMBase):
    __tablename__ = "tree_gant"
    __table_args__ = {"schema": "serafima"}

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    mvz_code: Mapped[str | None]
    project_code: Mapped[str | None]
    parent_id: Mapped[int | None]
    level: Mapped[int | None]
    operation_name: Mapped[str | None]
    started_plan: Mapped[date | None]
    finished_plan: Mapped[date | None]
    started_predict: Mapped[date | None]
    finished_predict: Mapped[date | None]
    started_fact: Mapped[date | None]
    finished_fact: Mapped[date | None]
    monitoring: Mapped[str | None]
    subproject_code: Mapped[str | None]
    is_key_milestone: Mapped[bool | None]
    is_control_milestone: Mapped[bool | None]
    status: Mapped[str | None]
    is_approved: Mapped[bool | None]
    start_period: Mapped[int | None]
    plan_type: Mapped[str | None]
    oper_code: Mapped[str | None]
