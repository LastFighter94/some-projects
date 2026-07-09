from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import DirectionDataError
from exceptions.api import DirectionInUseError
from exceptions.api import DirectionNotFoundError
from models.problem_questions import ProblemQuestionsModel
from models.temp.direction import DirectionModel
from schemas.temp.direction import DirectionForm


@dataclass
class DirectionsRepository:
    session: Session

    def create_direction(self, creation_data: DirectionForm, user_id: int):
        direction = DirectionModel(
            title=creation_data.title,
            is_archived=creation_data.is_archived,
            created_by_id=user_id,
            updated_by_id=user_id,
            updated_at=datetime.now(),
        )
        try:
            self.session.add(direction)
            self.session.flush()
        except Exception:
            raise DirectionDataError
        return direction

    def get_all_directions(self):
        stmt = select(DirectionModel).order_by(DirectionModel.id)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_by_id(self, direction_id: int):
        stmt = select(DirectionModel).where(DirectionModel.id == direction_id)
        result = self.session.execute(stmt).scalars().one_or_none()
        if not result:
            raise DirectionNotFoundError
        return result

    def delete_direction(self, direction_id: int):
        stmt = select(ProblemQuestionsModel).where(
            ProblemQuestionsModel.direction_id == direction_id
        )
        result = self.session.execute(stmt).scalars().first()
        if result:
            raise DirectionInUseError
        stmt = select(DirectionModel).where(DirectionModel.id == direction_id)
        result = self.session.execute(stmt).scalars().first()
        if result:
            self.session.delete(result)
            return self.session.flush()
        raise DirectionNotFoundError

    def update_direction(
        self, direction_id: int, update_data: DirectionForm, user_id: int
    ):
        stmt = select(DirectionModel).where(DirectionModel.id == direction_id)
        result = self.session.execute(stmt).scalars().first()
        if not result:
            raise DirectionNotFoundError
        if update_data.title:
            result.title = update_data.title
        if update_data.is_archived:
            result.is_archived = update_data.is_archived
        result.updated_by_id = user_id
        try:
            self.session.flush()
        except Exception:
            raise DirectionDataError
        return result
