from dataclasses import dataclass

from sqlalchemy import delete
from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from exceptions.api import ParserDataNotFoundError
from models.temp.parser_data_type import ParserDataTypeModel


@dataclass
class ParserDataTypeRepository:
    session: Session

    def create_data_type(self, data_type: str):
        stmt = insert(ParserDataTypeModel).values(data_type_name=data_type)
        self.session.execute(stmt)

    def get_data_types(self):
        stmt = select(ParserDataTypeModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_data_type_by_name(self, name: str):
        stmt = select(ParserDataTypeModel).where(
            func.lower(ParserDataTypeModel.data_type_name) == name.lower()
        )
        result = self.session.execute(stmt).scalar_one_or_none()
        if result is None:
            raise ParserDataNotFoundError
        return result

    def get_or_create_parser_data_type(self, data_type_name: str):
        stmt = select(ParserDataTypeModel).where(
            func.lower(ParserDataTypeModel.data_type_name) == data_type_name.lower()
        )
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            stmt_insert = insert(ParserDataTypeModel).values(
                data_type_name=data_type_name,
            )
            self.session.execute(stmt_insert)
        return self.session.execute(stmt).scalar_one_or_none()

    def delete_data_type(self, data_type_id: int):
        stmt = delete(ParserDataTypeModel).where(ParserDataTypeModel.id == data_type_id)
        self.session.execute(stmt)

    def update_data_type(self, data_type_id: int, data_type: str):
        stmt = (
            update(ParserDataTypeModel)
            .where(ParserDataTypeModel.id == data_type_id)
            .values(data_type_name=data_type)
        )
        self.session.execute(stmt)
