from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from models.gonec import GonecModel


@dataclass
class SyncGonecRepository:
    session: Session

    def get_or_create_last_email_id(self) -> int:
        stmt = select(GonecModel)
        obj = self.session.execute(stmt).scalar_one_or_none()

        if obj is None:
            obj = GonecModel()
            self.session.add(obj)
            self.session.flush()

        return obj.mail_id

    def get_or_create_last_telegram_id(self) -> int:
        stmt = select(GonecModel)
        obj = self.session.execute(stmt).scalar_one_or_none()

        if obj is None:
            obj = GonecModel()
            self.session.add(obj)
            self.session.flush()

        return obj.telegram_id

    def update_last_email_id(self, mail_id: int):
        stmt = update(GonecModel).values(mail_id=mail_id)
        self.session.execute(stmt)
        self.session.flush()

    def update_last_telegram_id(self, telegram_id: int):
        stmt = update(GonecModel).values(telegram_id=telegram_id)
        self.session.execute(stmt)
        self.session.flush()
