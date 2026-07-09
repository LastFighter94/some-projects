from dataclasses import dataclass

from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWork
from enums.operations import OperationTypeEnum
from mdm.dals.gant_tree_DAL import SyncGanttTreeDAL
from schemas.messages_assignments.message import CreateInvestProjectMessageForm
from schemas.messages_assignments.message import CreateOperationMessageForm
from schemas.messages_assignments.message import CreateProjectMessageForm
from schemas.messages_assignments.message import CreateResponseToMessageForm


@dataclass
class OperationCreationResult:
    operation_id: int
    investment_project_id: int


@dataclass
class GetOrCreateOperationForMessage:
    uow: SyncUnitOfWork
    creation_data: (
        CreateInvestProjectMessageForm
        | CreateProjectMessageForm
        | CreateOperationMessageForm
        | CreateResponseToMessageForm
    )
    ods_session: Session

    def __call__(self) -> OperationCreationResult:
        methods_for_create = {
            CreateInvestProjectMessageForm: self._create_with_invest_project_type,
            CreateProjectMessageForm: self._create_with_project_type,
            CreateOperationMessageForm: self._create_with_operation_type,
            CreateResponseToMessageForm: self._get_with_existing_message,
        }
        creation_method = methods_for_create[type(self.creation_data)]
        result = creation_method()
        return result

    def _get_with_existing_message(self):
        operation_id = self.uow.messages.get_operation_id_by_message_id(
            self.creation_data.parent_message_id
        )
        investment_project_id = self.uow.operations.get_operation_by_id(
            operation_id
        ).invest_project_id
        return OperationCreationResult(
            operation_id=operation_id,
            investment_project_id=investment_project_id,
        )

    def _create_with_invest_project_type(self) -> OperationCreationResult:
        invest_project = self.uow.invest_projects.get_by_id(
            self.creation_data.invest_project_id
        )
        operation_name = invest_project.name

        mdm_dal = SyncGanttTreeDAL(self.ods_session)
        gant_operation_id = mdm_dal.get_gant_id(
            project_code=None,
            mvz_code=None,
            operation_name=operation_name,
        )

        operation_id = self.uow.operations.get_operation_id_by_name(
            operation_name=operation_name,
        )

        if not operation_id:
            new_operation = self.uow.operations.create_invest_operation(
                gant_operation_id=gant_operation_id,
                operation_name=operation_name,
                invest_project_id=invest_project.id,
                operation_type=OperationTypeEnum.INVEST_PROJECT,
            )
            operation_id = new_operation.id

        return OperationCreationResult(
            operation_id=operation_id,
            investment_project_id=invest_project.id,
        )

    def _create_with_project_type(self) -> OperationCreationResult:
        project = self.uow.projects.get_project_by_query(
            project_code=self.creation_data.project_code,
            mvz_code=self.creation_data.mvz_code,
        )

        mdm_dal = SyncGanttTreeDAL(self.ods_session)
        gant_operation_id = mdm_dal.get_gant_id(
            self.creation_data.project_code,
            self.creation_data.mvz_code,
            project.name,
        )

        operation_id = self.uow.operations.get_operation_id_by_query(
            project_code=self.creation_data.project_code,
            mvz_code=self.creation_data.mvz_code,
            operation_name=project.name,
        )

        if not operation_id:
            new_operation = self.uow.operations.create_operation(
                gant_operation_id=gant_operation_id,
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
                operation_name=project.name,
                project_id=project.id,
                invest_project_id=project.investment_project_id,
                operation_type=OperationTypeEnum.PROJECT,
            )
            operation_id = new_operation.id

        return OperationCreationResult(
            operation_id=operation_id,
            investment_project_id=project.investment_project_id,
        )

    def _create_with_operation_type(self) -> OperationCreationResult:
        project = self.uow.projects.get_project_by_query(
            project_code=self.creation_data.project_code,
            mvz_code=self.creation_data.mvz_code,
        )

        operation_id = self.uow.operations.get_operation_id_by_query(
            project_code=self.creation_data.project_code,
            mvz_code=self.creation_data.mvz_code,
            operation_name=self.creation_data.operation_name,
        )

        if not operation_id:
            new_operation = self.uow.operations.create_operation(
                gant_operation_id=self.creation_data.gant_operation_id,
                project_code=self.creation_data.project_code,
                mvz_code=self.creation_data.mvz_code,
                operation_name=self.creation_data.operation_name,
                project_id=project.id,
                invest_project_id=project.investment_project_id,
                operation_type=OperationTypeEnum.OPERATION,
            )
            operation_id = new_operation.id

        return OperationCreationResult(
            operation_id=operation_id,
            investment_project_id=project.investment_project_id,
        )
