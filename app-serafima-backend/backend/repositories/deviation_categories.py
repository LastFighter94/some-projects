from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from models import DeviationsCategoryModel


@dataclass
class DeviationCategoriesRepository:
    session: Session

    def get_deviation_categories(self):
        stmt = select(DeviationsCategoryModel)
        result = self.session.execute(stmt).scalars().all()
        return result
