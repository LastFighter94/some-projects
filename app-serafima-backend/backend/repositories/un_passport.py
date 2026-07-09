from dataclasses import dataclass

from sqlalchemy import and_
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.un_passport import UNPassportModel


@dataclass
class SyncUNPassportsRepository:
    session: Session

    def create(
        self,
        file_path: str,
        file_name: str,
        file_hash: str,
        investment_project_id: int,
    ) -> UNPassportModel:
        new_obj = UNPassportModel(
            file_path=file_path,
            file_name=file_name,
            file_hash=file_hash,
            investment_project_id=investment_project_id,
        )
        self.session.add(new_obj)
        self.session.flush()
        return new_obj

    def get_by_hash(self, invest_project_id: int, hash: str) -> UNPassportModel | None:
        stmt = select(UNPassportModel).where(
            and_(
                UNPassportModel.investment_project_id == invest_project_id,
                UNPassportModel.file_hash == hash,
            )
        )
        obj = self.session.scalars(stmt).first()
        return obj
