from dataclasses import dataclass
from typing import Sequence

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.confluence_memo import ConfluenceMemoModel
from schemas.confluence_memo import ConfluenceMemoDTO


@dataclass
class ConfluenceMemoRepository:
    session: Session

    def create_memo(self, content: list[ConfluenceMemoDTO]):
        if not content:
            return
        stmt = insert(ConfluenceMemoModel).values([x.model_dump() for x in content])
        stmt = stmt.on_conflict_do_update(
            index_elements=["title", "subtitle", "link"],
            set_={
                ConfluenceMemoModel.updated_at: stmt.excluded.updated_at,
                ConfluenceMemoModel.members: stmt.excluded.members,
                ConfluenceMemoModel.discuss: stmt.excluded.discuss,
                ConfluenceMemoModel.other_para_content: stmt.excluded.other_para_content,
                ConfluenceMemoModel.table: stmt.excluded.table,
                ConfluenceMemoModel.image: stmt.excluded.image,
            },
        )
        self.session.execute(stmt)

    def get_all(self) -> Sequence[ConfluenceMemoModel]:
        stmt = select(ConfluenceMemoModel).order_by(ConfluenceMemoModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result
