from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.factor_analysis import FactorAnalysisModel
from schemas.temp.factor_analysis import FactorAnalysisDTO


@dataclass
class FactorAnalysisRepository:
    session: Session

    def get_factor_analysis_data(
        self, investment_project_id: int, monitoring_version: int
    ):
        stmt = select(FactorAnalysisModel).where(
            FactorAnalysisModel.investment_project_id == investment_project_id,
            FactorAnalysisModel.monitoring_id == monitoring_version,
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def bulk_create_factor_analysis_data(
        self, factor_analysis_data: list[FactorAnalysisDTO]
    ):
        stmt = insert(FactorAnalysisModel).values(
            [x.model_dump() for x in factor_analysis_data]
        )
        stmt = stmt.on_conflict_do_update(
            index_elements=["field", "parameter", "value_date", "metric"],
            set_=dict(
                {
                    FactorAnalysisModel.investment_project_id: stmt.excluded.investment_project_id,
                    FactorAnalysisModel.monitoring_id: stmt.excluded.monitoring_id,
                    FactorAnalysisModel.calculation_result: stmt.excluded.calculation_result,
                    FactorAnalysisModel.comment_calc: stmt.excluded.comment_calc,
                }
            ),
        )
        self.session.execute(stmt)
        self.session.flush()
