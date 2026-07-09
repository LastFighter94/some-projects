from dataclasses import dataclass

from sqlalchemy import delete
from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.parser_category import ParserCategoryModel


@dataclass
class ParserCategoryRepository:
    session: Session

    def create_parser_category(self, category_name: str):
        stmt = insert(ParserCategoryModel).values(category_name=category_name)
        self.session.execute(stmt)

    def get_or_create_parser_category(self, category_name: str):
        stmt = select(ParserCategoryModel).where(
            ParserCategoryModel.category_name == category_name
        )
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            stmt_insert = insert(ParserCategoryModel).values(
                category_name=category_name
            )
            self.session.execute(stmt_insert)
        return self.session.execute(stmt).scalar_one_or_none()

    def get_by_name_parser_category(self, category_name: str):
        _category_name = category_name.strip()
        _category_name = _category_name.upper()
        stmt = select(ParserCategoryModel).where(
            func.upper(ParserCategoryModel.category_name) == _category_name
        )
        result = self.session.execute(stmt).scalar_one_or_none()
        return result

    def get_parser_categories(self):
        stmt = select(ParserCategoryModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def delete_parser_category(self, category_id: str):
        stmt = delete(ParserCategoryModel).where(ParserCategoryModel.id == category_id)
        self.session.execute(stmt)

    def update_parser_category(self, category_id: str, category_name: str):
        stmt = (
            update(ParserCategoryModel)
            .where(ParserCategoryModel.id == category_id)
            .values(category_name=category_name)
        )
        self.session.execute(stmt)
