from dataclasses import dataclass

from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.temp.capex import CapexModel
from schemas.temp.capex import CapexDTO


@dataclass
class CapexRepository:
    session: Session

    def bulk_create(self, capex_list: list[CapexDTO]):
        stmt = insert(CapexModel).values([x.model_dump() for x in capex_list])
        self.session.execute(stmt)
        self.session.commit()
