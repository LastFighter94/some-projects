from dataclasses import dataclass

from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.land_allotment import LandAllotmentModel
from schemas.temp.land_allotment import LandAllotmentDTO


@dataclass
class LandAllotmentRepository:
    session: Session

    def bulk_create_allotment(self, data: list[LandAllotmentDTO]):
        stmt = insert(LandAllotmentModel).values([x.model_dump() for x in data])
        stmt = stmt.on_conflict_do_update(
            index_elements=[
                "investment_project_id",
                "mvz_code",
                "operation_name",
                "rental_agreement",
            ],
            set_=dict({LandAllotmentModel.created_at: stmt.excluded.created_at}),
        )
        self.session.execute(stmt)
        self.session.commit()
