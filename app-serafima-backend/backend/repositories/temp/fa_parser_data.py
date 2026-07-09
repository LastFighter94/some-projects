from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.fa_parser_data import FactorAnalysisParserDataModel
from schemas.temp.fa_parser_data import FAParserDataDTO


@dataclass
class FAParserDataRepository:
    session: Session

    def get_parser_data(
        self, monitoring_id: int, investment_project_id: int, endpoint_code: str
    ):
        stmt = select(FactorAnalysisParserDataModel).where(
            FactorAnalysisParserDataModel.monitoring_id == monitoring_id,
            FactorAnalysisParserDataModel.investment_project_id
            == investment_project_id,
            FactorAnalysisParserDataModel.endpoint_code == endpoint_code,
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def bulk_create_fa_parser_data(self, data: list[FAParserDataDTO]):
        query = insert(FactorAnalysisParserDataModel).values(
            [x.model_dump() for x in data]
        )
        query = query.on_conflict_do_update(
            index_elements=["investment_project_id", "category", "monitoring_id"],
            set_={
                FactorAnalysisParserDataModel.value: query.excluded.value,
                FactorAnalysisParserDataModel.start_value: query.excluded.start_value,
                FactorAnalysisParserDataModel.comment: query.excluded.comment,
            },
        )
        self.session.execute(query)
        self.session.flush()
