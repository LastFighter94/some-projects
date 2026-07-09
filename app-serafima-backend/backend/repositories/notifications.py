import uuid
from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import Session

from models.notifications import NotificationModel


@dataclass
class NotificationsRepository:
    session: Session

    def create(
        self,
        id: str | uuid.UUID,
        content: dict,
        assignment_id: int | None = None,
        message_id: int | None = None,
        deviation_id: int | None = None,
    ) -> NotificationModel:
        obj = NotificationModel(
            id=id,
            content=content,
            assignment_id=assignment_id,
            message_id=message_id,
            deviation_id=deviation_id,
        )

        self.session.add(obj)
        self.session.flush()
        return obj

    def update(self, obj: NotificationModel, update_data: dict) -> NotificationModel:
        for key, value in update_data.items():
            if hasattr(obj, key):
                setattr(obj, key, value)
            else:
                raise AttributeError(
                    f"Field '{key}' does not exist in NotificationModel"
                )

        self.session.merge(obj)
        self.session.flush()

        return obj

    def get_records_for_processing(self) -> list[NotificationModel]:
        stmt = text(
            """
            SELECT
                id,
                content,
                status,
                created_at,
                processed_at,
                error_message,
                assignment_id,
                message_id
            FROM
                serafima.notifications
            WHERE
                status IN ('CREATED', 'TRANSPORT_ERROR')
                OR (status = 'PROCESSED' AND processed_at < NOW() - INTERVAL '5 minutes')
            """
        )
        rows = self.session.execute(stmt).all()

        model_objs = [NotificationModel(**row._mapping) for row in rows]
        return model_objs

    def get_by_id(self, notification_id: str | uuid.UUID) -> NotificationModel | None:
        stmt = select(NotificationModel).where(NotificationModel.id == notification_id)

        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj
