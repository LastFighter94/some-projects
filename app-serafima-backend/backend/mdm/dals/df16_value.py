from dataclasses import dataclass

from pydantic import BaseModel
from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy.orm import Session

from mdm.models import df16_value_table
from mdm.models import DF16Attrib


class DF16ValueDTO(BaseModel):
    row_id: int
    attr_id: DF16Attrib
    value: str


@dataclass
class DF16ValueDAL:
    ods_session: Session

    def get_records(self, name_pattern) -> list[DF16ValueDTO]:
        target_rows_subquery = (
            select(df16_value_table.c.df16_row_id)
            .where(df16_value_table.c.df16_attrib_id == DF16Attrib.MVZ_NAME)
            .where(df16_value_table.c.df16_value.like(name_pattern))
            .scalar_subquery()
        )
        stmt = (
            select(
                df16_value_table.c.df16_row_id,
                df16_value_table.c.df16_attrib_id,
                df16_value_table.c.df16_value,
            )
            .where(df16_value_table.c.df16_row_id.in_(target_rows_subquery))
            .where(
                or_(
                    df16_value_table.c.df16_attrib_id == DF16Attrib.MVZ_CODE,
                    df16_value_table.c.df16_attrib_id == DF16Attrib.PROJECT_CODE,
                    df16_value_table.c.df16_attrib_id == DF16Attrib.DF_NAME,
                )
            )
        )
        rows = self.ods_session.execute(stmt).all()

        records = []
        for row in rows:
            row_id, attr_id, value = row
            records.append(
                DF16ValueDTO(
                    row_id=row_id,
                    attr_id=attr_id,
                    value=value,
                )
            )

        return records
