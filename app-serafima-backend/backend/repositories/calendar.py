from dataclasses import dataclass
from datetime import date
from typing import Optional

from sqlalchemy import insert
from sqlalchemy import select
from sqlalchemy.orm import Session

from exceptions.api import CalendarNotFoundError
from models.calendar.calendar import CalendarModel


@dataclass
class SyncCalendarRepository:
    session: Session

    def get_by_id(self, calendar_id: int) -> CalendarModel | None:
        stmt = select(CalendarModel).where(CalendarModel.id == calendar_id)
        obj = self.session.scalars(stmt).one_or_none()
        if not obj:
            raise CalendarNotFoundError()
        return obj

    def get_or_create(self, current_date: date, description: Optional[str] = None):
        stmt = select(CalendarModel).where(CalendarModel.current_date == current_date)
        result = self.session.execute(stmt).scalar_one_or_none()
        if not result:
            stmt_insert = insert(CalendarModel).values(
                current_date=current_date,
                description=description,
            )
            self.session.execute(stmt_insert)
        return self.session.execute(stmt).scalar_one_or_none()

    def get_all(
        self, start_date: Optional[date] = None, end_date: Optional[date] = None
    ) -> list[CalendarModel]:
        stmt = select(CalendarModel)
        if start_date:
            stmt = stmt.where(CalendarModel.current_date >= start_date)
        if end_date:
            stmt = stmt.where(CalendarModel.current_date <= end_date)

        stmt = stmt.order_by(CalendarModel.current_date)
        return self.session.execute(stmt).scalars().all()
