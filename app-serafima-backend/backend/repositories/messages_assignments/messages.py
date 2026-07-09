from dataclasses import dataclass
from typing import Sequence

from sqlalchemy import func
from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from exceptions.api import MessageNotFound
from models import AssignmentModel
from models import ProjectModel
from models import ReadedMessagesModel
from models.messages_assignments.messages import MessageModel
from models.operations import OperationModel
from schemas.messages_assignments.message import Message
from schemas.messages_assignments.message import MessageDTO
from schemas.messages_assignments.message import MessageUpdate
from services.messages.target_period import get_target_period


@dataclass
class SyncMessagesRepository:
    session: Session

    def bulk_create(self, data: list[MessageDTO]):
        stmt = insert(MessageModel).values([x.model_dump() for x in data])
        self.session.execute(stmt)
        self.session.flush()

    def messages_id_validation(self, message_id: int):
        validation_stmt = select(MessageModel).where(MessageModel.id == message_id)
        validation_result = (
            self.session.execute(validation_stmt).scalars().one_or_none()
        )
        if not validation_result:
            raise MessageNotFound

    def get_user_messages(self, email: str):
        stmt = (
            select(MessageModel)
            .where(
                or_(MessageModel.recipient.any(email), MessageModel.created_by == email)
            )
            .order_by(MessageModel.created_at.desc())
        )

        result = self.session.execute(stmt).scalars().all()
        return result

    def get_child_messages(self, parent_message_id: int):
        stmt = select(MessageModel).where(
            MessageModel.parent_message_id == parent_message_id
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_all(
        self,
        invest_project_id: int | None = None,
        project_id: int | None = None,
        gant_operation_id: int | None = None,
        with_assignments: bool = False,
    ) -> Sequence[Message]:
        stmt = (
            select(MessageModel)
            .where(
                MessageModel.is_archived.is_(False),
                MessageModel.is_deleted.is_(False),
            )
            .join(OperationModel, MessageModel.operation_id == OperationModel.id)
            .order_by(MessageModel.created_at.desc())
        )

        if invest_project_id is not None:
            stmt = stmt.where(OperationModel.invest_project_id == invest_project_id)

        if project_id is not None:
            stmt = stmt.where(OperationModel.project_id == project_id)

        if gant_operation_id is not None:
            stmt = stmt.where(OperationModel.gant_operation_id == gant_operation_id)

        if with_assignments:
            stmt = stmt.options(selectinload(MessageModel.assignments))

        result = self.session.execute(stmt).scalars().all()
        return result

    def get_message_by_id(self, message_id: int) -> MessageModel | None:
        """
        Получение сообщения по ID сообщения
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = select(MessageModel).where(MessageModel.id == message_id)
        result = self.session.execute(stmt).scalars().one_or_none()
        return result

    def get_operation_id_by_message_id(self, message_id: int):
        """
        Получение ID операции по ID сообщения
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = select(MessageModel.operation_id).where(MessageModel.id == message_id)
        result = self.session.execute(stmt).scalar()
        return result

    def get_operation_messages_count(self, project_id: int, gant_operation_id: int):
        """
        Получение количества сообщений по ID операции
        :param project_id:
        :param gant_operation_id:
        :return:
        """
        stmt = None
        if project_id:
            stmt = (
                select(func.count(MessageModel.id))
                .where(
                    OperationModel.project_id == project_id,
                    MessageModel.is_archived.is_(False),
                    MessageModel.is_deleted.is_(False),
                )
                .join(OperationModel, MessageModel.operation_id == OperationModel.id)
                .join(ProjectModel, OperationModel.project_id == ProjectModel.id)
            )
        elif gant_operation_id:
            stmt = (
                select(func.count(MessageModel.id))
                .where(
                    OperationModel.gant_operation_id == gant_operation_id,
                    MessageModel.is_archived.is_(False),
                    MessageModel.is_deleted.is_(False),
                )
                .join(OperationModel, MessageModel.operation_id == OperationModel.id)
                .join(ProjectModel, OperationModel.project_id == ProjectModel.id)
            )

        result = self.session.execute(stmt).scalar()
        return result

    def get_message_assignments_count(self, message_id: int):
        """
        Получение количества сообщений по ID операции
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = select(func.count(AssignmentModel.id)).where(
            AssignmentModel.message_id == message_id
        )

        result = self.session.execute(stmt).scalar()
        return result

    def get_archived_messages(self, period):
        """
        Получение архивных сообщений за определенный период
        :param period:
        :return:
        """
        target_period = get_target_period(period)
        stmt = (
            select(MessageModel)
            .where(MessageModel.is_archived)
            .where(MessageModel.archived_at >= target_period)
        )
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_assignments_for_message(self, message_id: int):
        """
        Получение поручений для сообщения
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            select(AssignmentModel)
            .where(AssignmentModel.message_id == message_id)
            .order_by(AssignmentModel.created_at.desc())
        )

        result = self.session.execute(stmt).scalars().all()
        return result

    def create_message(
        self,
        operation_id: int,
        created_by: str,
        recipient: str,
        title: str,
        message: str,
        is_urgent: bool,
        file_path: str | None = None,
        file_name: str | None = None,
        parent_message_id: int | None = None,
    ) -> Message:
        """
        Создание нового сообщения, добавление в БД
        :param operation_id:
        :param created_by:
        :param recipient:
        :param title:
        :param message:
        :param is_urgent:
        :param file_path:
        :param file_name:
        :param parent_message_id:
        :return:
        """
        message_model = MessageModel(
            operation_id=operation_id,
            created_by=created_by,
            recipient=recipient,
            title=title,
            message=message,
            file_path=file_path,
            file_name=file_name,
            is_urgent=is_urgent,
            parent_message_id=parent_message_id,
        )
        self.session.add(message_model)
        self.session.flush()
        return message_model

    def update(
        self,
        message_id: int,
        to_update: MessageUpdate,
    ) -> MessageModel | None:
        """
        Обновление сообщения по ID
        :param message_id:
        :param to_update:
        :return:
        """
        self.messages_id_validation(message_id)
        update_data = to_update.model_dump(exclude_unset=True)
        update_stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(update_data)
        )
        self.session.execute(statement=update_stmt)
        self.session.flush()
        return self.get_message_by_id(message_id)

    def update_file_path(self, message_id: int, file_path: str, file_name: str) -> None:
        """
        Обновление пути к файлу в сообщении
        :param message_id:
        :param file_path:
        :param file_name:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(file_path=file_path, file_name=file_name)
        )
        self.session.execute(stmt)
        self.session.flush()

    def archive(self, message_id: int) -> None:
        """
        Архивирование сообщения по ID
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(is_archived=True, archived_at=func.now())
        )
        self.session.execute(stmt)
        self.session.flush()
        return self.get_message_by_id(message_id)

    def unarchive(self, message_id: int) -> None:
        """
        Восстановление архивированного сообщения по ID
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(is_archived=False, archived_at=None)
        )
        self.session.execute(stmt)
        self.session.flush()
        return self.get_message_by_id(message_id)

    def mark_as_read(self, message_id: int) -> None:
        """
        Отметка сообщения как прочитанного
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(is_read=True)
        )
        self.session.execute(stmt)
        self.session.flush()
        return self.get_message_by_id(message_id)

    def delete(self, message_id: int) -> None:
        """
        Удаление сообщения по ID
        :param message_id:
        :return:
        """
        self.messages_id_validation(message_id)
        stmt = (
            update(table=MessageModel)
            .where(MessageModel.id == message_id)
            .values(is_deleted=True)
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_messages_count_by_invest_project_id(self, invest_project_id: int):
        """
        Получение количества сообщений по ID инвестиционного проекта
        :param invest_project_id:
        :return:
        """
        stmt = (
            select(func.count(MessageModel.id))
            .where(
                OperationModel.invest_project_id == invest_project_id,
                MessageModel.is_archived.is_(False),
                MessageModel.is_deleted.is_(False),
            )
            .join(OperationModel, MessageModel.operation_id == OperationModel.id)
        )

        result = self.session.execute(stmt).scalar()
        return result

    def create_readed_message(self, message_id: int, user_sub: str):
        stmt = insert(ReadedMessagesModel).values(
            message_id=message_id, user_sub=user_sub
        )
        self.session.execute(stmt)
        self.session.flush()
