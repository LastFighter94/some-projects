from dataclasses import dataclass

from sqlalchemy import delete
from sqlalchemy import insert
from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import ParserDataNotFoundError
from models.temp.parser_data import ParserDataModel
from schemas.temp.parser_data import ParserDataDTO


@dataclass
class ParserDataRepository:
    session: Session

    def get_parser_data(
        self,
        monitoring_id: int = None,
        invest_project_id: int = None,
        parser_type_id: int = None,
    ):
        stmt = select(ParserDataModel)
        if monitoring_id:
            stmt = stmt.where(ParserDataModel.monitoring_id == monitoring_id)
        if invest_project_id:
            stmt = stmt.where(
                ParserDataModel.investment_project_id == invest_project_id
            )
        if parser_type_id:
            stmt = stmt.where(ParserDataModel.type_id == parser_type_id)
        stmt = stmt.order_by(ParserDataModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_parser_data_by_id(self, data_id: int):
        stmt = select(ParserDataModel).where(ParserDataModel.id == data_id)
        result = self.session.execute(stmt).scalars().first()
        if not result:
            raise ParserDataNotFoundError
        return result

    def create_parser_data(self, to_create: ParserDataDTO):
        stmt = insert(ParserDataModel).values(
            investment_project_id=to_create.investment_project_id,
            date=to_create.date,
            value=to_create.value,
            monitoring_id=to_create.monitoring_id,
            type_id=to_create.type_id,
            category_id=to_create.category_id,
        )
        self.session.execute(stmt)

    def delete_parser_data(
        self, monitoring_id: int, investment_project_id: int, type_id: int
    ):
        stmt = delete(ParserDataModel).where(
            ParserDataModel.monitoring_id == monitoring_id,
            ParserDataModel.investment_project_id == investment_project_id,
            ParserDataModel.type_id == type_id,
        )
        self.session.execute(stmt)

    def bulk_create_parser_data(self, to_create_list: list[ParserDataDTO]):
        if not to_create_list:
            return
        first = to_create_list[0]
        self.delete_parser_data(
            first.monitoring_id, first.investment_project_id, first.type_id
        )

        stmt = insert(ParserDataModel).values([x.model_dump() for x in to_create_list])
        try:
            self.session.execute(stmt)
        except Exception as e:
            return f"При обновлении базы произошла ошибка: {e}"
