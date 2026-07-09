from dataclasses import dataclass

from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.npv_factor import NPVFactorModel
from schemas.temp.npv_factor import NPVFactorDTO


@dataclass
class NPVFactorRepository:
    session: Session

    def bulk_create_npv_factor(self, data: list[NPVFactorDTO]):
        stmt = insert(NPVFactorModel).values([x.model_dump() for x in data])
        stmt = stmt.on_conflict_do_update(
            index_elements=["investment_project_id", "monitoring_version", "product"],
            set_={
                NPVFactorModel.created_at: stmt.excluded.created_at,
                NPVFactorModel.npv_approve: stmt.excluded.npv_approve,
                NPVFactorModel.npv_predict: stmt.excluded.npv_predict,
                NPVFactorModel.components: stmt.excluded.components,
                NPVFactorModel.capex_infra: stmt.excluded.capex_infra,
                NPVFactorModel.opex_thionol: stmt.excluded.opex_thionol,
                NPVFactorModel.thionol_growth: stmt.excluded.thionol_growth,
                NPVFactorModel.capex_drilling: stmt.excluded.capex_drilling,
                NPVFactorModel.ndd: stmt.excluded.ndd,
                NPVFactorModel.ndpi: stmt.excluded.ndpi,
                NPVFactorModel.macro_params: stmt.excluded.macro_params,
                NPVFactorModel.extraction: stmt.excluded.extraction,
                NPVFactorModel.other: stmt.excluded.other,
                NPVFactorModel.npv_approve_burn: stmt.excluded.npv_approve_burn,
            },
        )
        self.session.execute(stmt)
        self.session.commit()
