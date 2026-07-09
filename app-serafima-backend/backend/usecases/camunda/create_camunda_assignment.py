import os
import uuid
from dataclasses import dataclass
from datetime import datetime

from fastapi import UploadFile
from starlette.requests import Request

from clients.camunda_notifications import CamundaNotificationClient
from clients.nextcloud_client import NextCloudClient
from database import SyncODSSessionFactory
from database.unit_of_work import SyncUnitOfWorkManager
from enums.camunda_process_type import CamundaProcessType
from enums.news import NewsSourceTypeEnum
from enums.news import OperNewsSourceEnum
from enums.operations import OperationTypeEnum
from exceptions.api import ControlDateError
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from exceptions.api import UserNotFound
from mdm.dals.gant_tree_DAL import SyncGanttTreeDAL
from models import AssignmentModel
from models.messages_assignments.assignments import CamundaStatus
from schemas.messages_assignments.assignment import AssignmentResponse
from schemas.messages_assignments.assignment import CreateCamundaAssignmentDTO
from schemas.messages_assignments.assignment import CreateInvestProjectAssignment
from schemas.messages_assignments.assignment import CreateMessageAssignment
from schemas.messages_assignments.assignment import CreateOperationAssignment
from schemas.messages_assignments.assignment import CreateProjectAssignment
from schemas.messages_assignments.assignment import SendAssignmentToCamunda
from services.auth_tokens import AuthUser


NOT_ALLOWED_EXTENSIONS = {
    ".exe",
    ".bat",
    ".sh",
    ".cmd",
    ".msi",
    ".js",
    ".php",
    ".asp",
    ".jsp",
    ".pl",
}


@dataclass
class CreateCamundaAssignmentUseCase:
    uow_manager: SyncUnitOfWorkManager
    creation_data: (
        CreateMessageAssignment
        | CreateProjectAssignment
        | CreateOperationAssignment
        | CreateInvestProjectAssignment
    )
    user: AuthUser
    request: Request
    host = None
    source_type: NewsSourceTypeEnum | None = None
    file: list[UploadFile] | None = None

    def __call__(self) -> AssignmentResponse:
        self.host = self.request.headers.get("host")

        self.responsibles_handler()
        self.validator()

        methods_for_create = {
            CreateMessageAssignment: self.create_assignment_message,
            CreateProjectAssignment: self.create_assignment_project,
            CreateOperationAssignment: self.create_assignment_operation,
            CreateInvestProjectAssignment: self.create_assignment_invest_project,
        }
        creation_method = methods_for_create[type(self.creation_data)]
        business_key = uuid.uuid4()
        new_assignment = creation_method(business_key)

        if self.file:
            for file in self.creation_data.file:
                if os.path.splitext(file.filename.lower())[1] in NOT_ALLOWED_EXTENSIONS:
                    raise InvalidFileType
            self.upload_files(new_assignment)

        data_for_camunda = PrepareDataForCamunda(
            self.uow_manager,
            assignment=new_assignment,
            host=self.host,
            business_key=business_key,
        )
        prepared_data_for_camunda = data_for_camunda()
        self.send_notification_to_camunda(prepared_data_for_camunda)

        with self.uow_manager as uow:
            uow.assignments.change_assignment_status(
                new_assignment.id, status=CamundaStatus.OPENED
            )
            new_assignment = uow.assignments.get_assignment_by_id(new_assignment.id)
        return AssignmentResponse.model_validate(new_assignment)

    def responsibles_handler(self):
        responsibles_list = []
        for resp in self.creation_data.responsibles:
            if "," in resp:
                cur_responsibles = resp.split(",")
                for cur_resp in cur_responsibles:
                    responsibles_list.append(cur_resp.strip())
            else:
                responsibles_list.append(resp)
        self.creation_data.responsibles = responsibles_list

    def validator(self):
        cur_date = datetime.now().date()

        if self.creation_data.control_date < cur_date:
            raise ControlDateError

        with self.uow_manager as uow:
            responsibles = [
                uow.users.get_by_work_email(e) for e in self.creation_data.responsibles
            ]
            if any(not r for r in responsibles):
                raise UserNotFound(
                    "Ответственный пользователь не найден. Поручение не создано."
                )

    def upload_files(self, assignment: AssignmentResponse):
        nextcloud_client = NextCloudClient()

        for file in self.file:
            masked_file_name = f"{assignment.created_at.date()}_{assignment.business_key}_{file.filename}"
            r = nextcloud_client.upload_file(
                file_path="Файлы поручений", file_name=masked_file_name, file=file
            )
            if r.status_code in (200, 204, 201):
                file_url = nextcloud_client.get_public_open_cloud_link(
                    file_path="Файлы поручений", file_name=masked_file_name
                )
                with self.uow_manager as uow:
                    uow.assignments.update_assignment_file_url(
                        assignment_id=assignment.id, file_url=file_url
                    )
            else:
                raise FileUploadFailed("Не удалось загрузить файл в NextCloud")

    def create_assignment_operation(self, business_key: uuid.UUID):
        with self.uow_manager as uow:
            operation_id = uow.operations.get_operation_id_by_query(
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
                operation_name=self.creation_data.operation_name,
            )

            if not operation_id:
                project = uow.projects.get_project_by_query(
                    project_code=self.creation_data.project_code,
                    mvz_code=self.creation_data.mvz_code,
                )
                if project:
                    invest_project_id = project.investment_project_id
                    project_id = project.id
                else:
                    invest_project_id = None
                    project_id = None

                operation_id = self.create_new_operation(
                    self.creation_data.gant_operation_id,
                    project_id,
                    self.creation_data.operation_name,
                    invest_project_id,
                    operation_type=OperationTypeEnum.OPERATION,
                )
            new_assignment = self.add_camunda_assignment_to_database(
                operation_id, business_key
            )

            new_assignment_obj = self.get_pydantic_object(new_assignment)
            self.create_oper_news(new_assignment)
            return new_assignment_obj

    def create_assignment_invest_project(self, business_key: uuid.UUID):
        with self.uow_manager as uow:
            invest_project = uow.invest_projects.get_by_id(
                self.creation_data.invest_project_id
            )
            operation_name = invest_project.name
            with SyncODSSessionFactory() as ods_session:
                mdm_dal = SyncGanttTreeDAL(ods_session)
                gant_operation_id = mdm_dal.get_gant_id(
                    project_code=None,
                    mvz_code=None,
                    operation_name=operation_name,
                )
            operation_id = uow.operations.get_operation_id_by_name(
                operation_name=operation_name,
            )
            if not operation_id:
                operation_id = self.create_new_operation(
                    gant_operation_id,
                    None,
                    operation_name,
                    self.creation_data.invest_project_id,
                    operation_type=OperationTypeEnum.INVEST_PROJECT,
                )

            new_assignment = self.add_camunda_assignment_to_database(
                operation_id, business_key
            )
            new_assignment_obj = self.get_pydantic_object(new_assignment)

            if self.source_type == NewsSourceTypeEnum.MILESTONE:
                responsibility = [new_assignment.responsibles]
                uow.milestone_news.create_milestone_news(
                    name=new_assignment.title,
                    reason=new_assignment.content,
                    priority=new_assignment.is_urgent,
                    responsibility=responsibility,
                    invest_project_id=self.creation_data.invest_project_id,
                    message_id=None,
                )
            else:
                self.create_oper_news(new_assignment)
            return new_assignment_obj

    def create_assignment_project(self, business_key: uuid.UUID):
        with self.uow_manager as uow:
            project = uow.projects.get_project_by_query(
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
            )
            if project:
                invest_project_id = project.investment_project_id
                project_name = project.name
                project_id = project.id
            else:
                invest_project_id = None
                project_name = None
                project_id = None

            operation_id = uow.operations.get_operation_id_by_query(
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
                operation_name=project_name,
            )

            if not operation_id:
                with SyncODSSessionFactory() as ods_session:
                    mdm_dal = SyncGanttTreeDAL(ods_session)
                    gant_operation_id = mdm_dal.get_gant_id(
                        self.creation_data.project_code,
                        self.creation_data.mvz_code,
                        project_name,
                    )
                operation_id = self.create_new_operation(
                    gant_operation_id,
                    project_id,
                    project_name,
                    invest_project_id,
                    operation_type=OperationTypeEnum.PROJECT,
                )

            new_assignment = self.add_camunda_assignment_to_database(
                operation_id, business_key
            )

            self.create_oper_news(new_assignment)
            new_assignment_obj = self.get_pydantic_object(new_assignment)
            return new_assignment_obj

    def create_assignment_message(self, business_key: uuid.UUID):
        with self.uow_manager as uow:
            operation_id = uow.messages.get_operation_id_by_message_id(
                self.creation_data.message_id
            )
            new_assignment = self.add_camunda_assignment_to_database(
                operation_id, business_key, self.creation_data.message_id
            )

            self.create_oper_news(new_assignment)
            new_assignment_obj = self.get_pydantic_object(
                new_assignment, new_assignment.message_id
            )
            return new_assignment_obj

    def create_oper_news(self, created_assignment: AssignmentModel):
        with self.uow_manager as uow:
            invest_project_id = uow.operations.get_invest_project_id_by_operation_id(
                created_assignment.operation_id
            )
            if isinstance(self.creation_data, CreateInvestProjectAssignment):
                invest_project_id = self.creation_data.invest_project_id

            uow.oper_news.create_oper_news(
                source=OperNewsSourceEnum.SERAFIMA,
                is_critical=created_assignment.is_urgent,
                created_at=created_assignment.created_at,
                title=created_assignment.title,
                content=created_assignment.content,
                source_url=created_assignment.task_link,
                invest_project_id=invest_project_id,
                assignment_id=created_assignment.id,
            )

    def create_new_operation(
        self,
        gant_operation_id,
        project_id,
        operation_name,
        invest_project_id,
        operation_type,
    ):
        with self.uow_manager as uow:
            new_operation = uow.operations.create_operation(
                gant_operation_id=gant_operation_id,
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
                operation_name=operation_name,
                project_id=project_id,
                invest_project_id=invest_project_id,
                operation_type=operation_type,
            )
            return new_operation.id

    def add_camunda_assignment_to_database(
        self,
        operation_id: int,
        business_key: uuid.UUID,
        message_id: int | None = None,
    ):
        to_create = CreateCamundaAssignmentDTO(
            business_key=str(business_key),
            title=self.creation_data.title,
            content=self.creation_data.content,
            responsibles=self.creation_data.responsibles,
            owners=[self.user.work_email],
            control_date=self.creation_data.control_date,
            is_urgent=self.creation_data.is_urgent,
            operation_id=operation_id,
            status=CamundaStatus.STARTED,
        )
        with self.uow_manager as uow:
            new_assignment = uow.assignments.create_camunda_assignment(
                to_create, message_id=message_id
            )
        return new_assignment

    @staticmethod
    def get_pydantic_object(
        new_assignment: AssignmentModel, message_id: int | None = None
    ):
        new_assignment_obj = AssignmentResponse(
            id=new_assignment.id,
            message_id=message_id,
            business_key=new_assignment.business_key,
            title=new_assignment.title,
            content=new_assignment.content,
            responsibles=new_assignment.responsibles,
            owners=new_assignment.owners,
            control_date=new_assignment.control_date,
            is_urgent=new_assignment.is_urgent,
            deligated_to=new_assignment.deligated_to,
            commentary=new_assignment.commentary,
            status=new_assignment.status,
            task_link=new_assignment.task_link,
            created_at=new_assignment.created_at,
            file_url=new_assignment.file_url,
        )
        return new_assignment_obj

    @staticmethod
    def send_notification_to_camunda(prepared_data_for_camunda: dict):
        camunda_notification = CamundaNotificationClient(
            data=prepared_data_for_camunda,
            process_type=CamundaProcessType.start_assignment_process,
        )
        camunda_notification.sent_notification_to_camunda()


@dataclass
class PrepareDataForCamunda:
    uow_manager: SyncUnitOfWorkManager
    assignment: AssignmentResponse
    host: str
    business_key: uuid.UUID

    def __call__(self):
        prepared_data = self.prepare_data_for_camunda()
        return prepared_data

    def prepare_data_for_camunda(self):
        formatted_date = self._get_formatted_date()
        task_link = self._get_and_update_task_link(self.business_key)
        (
            responsible_names,
            responsibles_emails,
            owners_names,
            owners_emails,
        ) = self._get_users()

        assignment_to_send = SendAssignmentToCamunda(
            business_key=str(self.business_key),
            owners_names=owners_names,
            owners_emails=owners_emails,
            responsibles_names=responsible_names,
            responsibles_emails=responsibles_emails,
            task_subject=self.assignment.title,
            task_text=self.assignment.content,
            due_date=formatted_date,
            task_link=task_link,
            priority=self.assignment.is_urgent,
        )
        assignment_to_send_with_type = {
            "businessKey": str(assignment_to_send.business_key),
            "withVariablesInReturn": True,
            "variables": {
                "camunda_id": {
                    "value": str(assignment_to_send.business_key),
                    "type": "String",
                },
                "entity_type": {
                    "value": "поручение",
                    "type": "String",
                },
                "owners_names": {
                    "value": assignment_to_send.owners_names,
                    "type": "String",
                },
                "owners_emails": {
                    "value": assignment_to_send.owners_emails,
                    "type": "String",
                },
                "responsibles_names": {
                    "value": assignment_to_send.responsibles_names,
                    "type": "String",
                },
                "responsibles_emails": {
                    "value": assignment_to_send.responsibles_emails,
                    "type": "String",
                },
                "task_subject": {
                    "value": assignment_to_send.task_subject,
                    "type": "String",
                },
                "task_text": {
                    "value": assignment_to_send.task_text,
                    "type": "String",
                },
                "due_date": {
                    "value": assignment_to_send.due_date,
                    "type": "String",
                },
                "task_link": {
                    "value": assignment_to_send.task_link,
                    "type": "String",
                },
                "priority": {
                    "value": str(assignment_to_send.priority).lower(),
                    "type": "Boolean",
                },
            },
        }
        return assignment_to_send_with_type

    def _get_and_update_task_link(self, business_key):
        with self.uow_manager as uow:
            uow.assignments.update_business_key(self.assignment.id, business_key)
            task_link = (
                f"{self.host}/api/v1/camunda/get_assignments_by_email?email="
                + "{"
                + self.assignment.responsibles[0]
                + "}"
            )
            uow.assignments.update_task_link(self.assignment.id, task_link)
        return task_link

    def _get_formatted_date(self):
        formatted_date = self.assignment.control_date.strftime("%Y-%m-%d")
        return formatted_date

    def _get_users(self):
        with self.uow_manager as uow:
            try:
                responsibles_objs = [
                    uow.users.get_by_work_email(r) for r in self.assignment.responsibles
                ]
                owners_objs = [
                    uow.users.get_by_work_email(o) for o in self.assignment.owners
                ]
                responsible_names = ", ".join([r.full_name for r in responsibles_objs])
                responsibles_emails = ", ".join(
                    [r.work_email for r in responsibles_objs]
                )
                owners_names = ", ".join([r.full_name for r in owners_objs])
                owners_emails = ", ".join([r.work_email for r in owners_objs])
            except AttributeError:
                raise UserNotFound(
                    "Ответственный пользователь не найден. Поручение не создано."
                )
        return responsible_names, responsibles_emails, owners_names, owners_emails
