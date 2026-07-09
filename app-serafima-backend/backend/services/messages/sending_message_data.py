from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from typing import TYPE_CHECKING

from enums.operations import OperationTypeEnum

if TYPE_CHECKING:
    from database.unit_of_work import SyncUnitOfWork
    from models.messages_assignments.assignments import AssignmentModel
    from models.messages_assignments.messages import MessageModel
    from models.operations import OperationModel
    from models.projects.projects import ProjectModel
    from models import DeviationModel


@dataclass
class OperationDataForMessageDTO:
    operation: OperationModel
    investment_project_name: str
    project: ProjectModel | None


class OperationDataForMessage:
    @classmethod
    def get(cls, uow: SyncUnitOfWork, operation_id: int) -> OperationDataForMessageDTO:
        operation = uow.operations.get_operation_by_id(operation_id)

        match operation.operation_type:
            case OperationTypeEnum.INVEST_PROJECT:
                dto = cls._get_for_investment_project_type(operation)

            case OperationTypeEnum.PROJECT:
                dto = cls._get_for_project_type(uow, operation)

            case OperationTypeEnum.OPERATION:
                dto = cls._get_for_operation_type(uow, operation)

        return dto

    @staticmethod
    def _get_for_investment_project_type(operation: OperationModel):
        return OperationDataForMessageDTO(
            operation=operation,
            project=None,
            investment_project_name=operation.operation_name,
        )

    @staticmethod
    def _get_for_project_type(uow: SyncUnitOfWork, operation: OperationModel):
        project = uow.projects.get_by_id(
            project_id=operation.project_id,
            with_investment_project=True,
        )
        return OperationDataForMessageDTO(
            operation=operation,
            project=project,
            investment_project_name=project.investment_project.name,
        )

    @staticmethod
    def _get_for_operation_type(uow: SyncUnitOfWork, operation: OperationModel):
        if operation.project_id is not None:
            project = uow.projects.get_by_id(
                project_id=operation.project_id,
                with_investment_project=True,
            )
        else:
            project = uow.projects.get_project_by_query(
                project_code=operation.project_code,
                mvz_code=operation.mvz_code,
            )

        return OperationDataForMessageDTO(
            operation=operation,
            project=project,
            investment_project_name=project.investment_project.name,
        )


class NotificationContentGenerator:
    @staticmethod
    def create_message(message: MessageModel, data: OperationDataForMessageDTO):
        status = "‼️ Новое сообщение"
        message_text = message.message
        recipients = ", ".join(message.recipient)
        source = "Серафима"

        message_data = {
            "header_text": status,
            "invest_project_name": data.investment_project_name,
            "message_text": message_text,
            "responsible_text": recipients,
            "source_name": source,
        }

        if data.project is not None:
            message_data["project_name"] = data.project.name

        if data.operation.operation_type == OperationTypeEnum.OPERATION:
            message_data["operation_name"] = data.operation.operation_name

        return message_data

    @staticmethod
    def create_assignment(
        assignment: AssignmentModel, data: OperationDataForMessageDTO
    ):
        status = "📝 Новое поручение"
        assignment_text = assignment.content
        recipients = assignment.assigned_to_email
        control_date = datetime.fromtimestamp(assignment.control_date).strftime(
            "%Y-%m-%d"
        )
        source = "Серафима"

        message_data = {
            "header_text": status,
            "invest_project_name": data.investment_project_name,
            "assignment_text": assignment_text,
            "responsible_text": recipients,
            "deadline_date": control_date,
            "source_name": source,
        }

        if data.project is not None:
            message_data["project_name"] = data.project.name

        if data.operation.operation_type == OperationTypeEnum.OPERATION:
            message_data["operation_name"] = data.operation.operation_name

        return message_data

    @staticmethod
    def create_deviation_message(deviation: DeviationModel):
        status = deviation.operation_topic
        message_text = f"""
        Уважаемый (ая) {deviation.author}
        В рамках процесса мониторинга система Серафима зафиксировала отклонение – {deviation.operation_topic}. Пожалуйста, укажите причину возникшего отклонения
        [ссылка для перехода к задачам в Серафиме https://dev-serafima.dl.irkutskoil.ru/#/user]
        Если у Вас возникли вопросы или требуется помощь, обратитесь за поддержкой
        [ссылка на создание заявки в Gandiva https://gandiva.irkutskoil.ru/Request/New?DepartmentId=1&CategoryId=50&RequestTypeId=1689&JobTypeId=9774]
        С наилучшими пожеланиями, Системам Серафима
        """
        recipients = deviation.author
        source = "Серафима"

        message_data = {
            "header_text": status,
            "message_text": message_text,
            "responsible_text": recipients,
            "source_name": source,
        }
        return message_data
