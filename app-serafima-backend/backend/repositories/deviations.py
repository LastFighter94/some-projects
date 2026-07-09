from dataclasses import dataclass
from typing import Sequence

from sqlalchemy import delete
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from exceptions.api import DeviationNotFound
from models import DeviationModel
from schemas.deviations import DeviationDTO
from schemas.deviations import DeviationUpdate


@dataclass
class SyncDeviationsRepository:
    session: Session

    def check_deviation_exists(self, deviation_id: int):
        stmt = select(DeviationModel.id)
        result = self.session.execute(stmt).scalars().all()
        return deviation_id in result

    def create(
        self,
        author_email: str,
        reason: str,
        root_reason: str | None,
        reason_category_id: str | None,
        is_high_priority: bool,
        is_notified: bool,
        operation_id: int,
        operation_topic: str,
    ):
        new_deviation = DeviationModel(
            author=author_email,
            reason=reason,
            root_reason=root_reason,
            reason_category_id=reason_category_id,
            is_high_priority=is_high_priority,
            is_notified=is_notified,
            operation_id=operation_id,
            operation_topic=operation_topic,
        )
        self.session.add(new_deviation)
        self.session.flush()
        return new_deviation

    def get_all(self) -> Sequence[DeviationModel]:
        stmt = select(DeviationModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_by_operation_id(self, operation_id: int) -> Sequence[DeviationModel]:
        stmt = select(DeviationModel).where(DeviationModel.operation_id == operation_id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_by_id(self, deviation_id: int) -> DeviationModel:
        stmt = select(DeviationModel).where(DeviationModel.id == deviation_id)
        result = self.session.execute(stmt).scalars().first()
        if not result:
            raise DeviationNotFound
        return result

    def get_user_deviations(self, email: str):
        stmt = select(DeviationModel).where(DeviationModel.author == email)

        result = self.session.execute(stmt).scalars().all()
        return result

    def bulk_create_deviations(self, deviations: list[DeviationDTO]):
        stmt = insert(DeviationModel).values([x.model_dump() for x in deviations])
        self.session.execute(stmt)

    def update_deviation(self, deviation_id: int, update_data: DeviationUpdate):
        if not self.check_deviation_exists(deviation_id):
            raise DeviationNotFound
        update_data = update_data.model_dump(exclude_unset=True)
        stmt = (
            update(DeviationModel)
            .where(DeviationModel.id == deviation_id)
            .values(update_data)
        )
        self.session.execute(stmt)
        return self.get_by_id(deviation_id)

    def delete_deviation(self, deviation_id: int):
        if not self.check_deviation_exists(deviation_id):
            raise DeviationNotFound
        stmt = delete(DeviationModel).where(DeviationModel.id == deviation_id)
        self.session.execute(stmt)
