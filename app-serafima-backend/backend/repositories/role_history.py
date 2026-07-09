from typing import Sequence

from sqlalchemy import select
from sqlalchemy.orm import Session

from models import RoleHistoryModel


class SyncRoleHistoryRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_history_by_id(self, role_id: int) -> Sequence[RoleHistoryModel]:
        stmt = select(RoleHistoryModel).where(RoleHistoryModel.role_id == role_id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def create_history_action(self, role_id: int, action: str):
        stmt = RoleHistoryModel(role_id=role_id, action=action)
        self.session.add(stmt)
        self.session.flush()
