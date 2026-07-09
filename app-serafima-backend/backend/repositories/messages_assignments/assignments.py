from dataclasses import dataclass
from typing import Sequence

from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from exceptions.api import AssignmentNotFound
from models import OperationModel
from models.messages_assignments.assignments import AssignmentModel
from schemas.camunda.camunda_assignments import CamundaAssignmentUpdateForm
from schemas.messages_assignments.assignment import CreateCamundaAssignmentDTO


@dataclass
class SyncAssignmentsRepository:
    session: Session

    def get_assignments_by_project_id(
        self, project_id: int
    ) -> Sequence[AssignmentModel]:
        stmt = (
            select(AssignmentModel)
            .where(OperationModel.project_id == project_id)
            .join(OperationModel, AssignmentModel.operation_id == OperationModel.id)
        )
        assignments = self.session.execute(stmt).scalars().all()
        return assignments

    def get_assignments_by_gant_id(self, gant_id: int):
        stmt = (
            select(AssignmentModel)
            .where(OperationModel.gant_operation_id == gant_id)
            .join(OperationModel, AssignmentModel.operation_id == OperationModel.id)
        )
        assignments = self.session.execute(stmt).scalars().all()
        return assignments

    def get_assignments_ids_by_operation_ids(self, operation_ids_subquery: select):
        message_ids_subquery = (
            select(AssignmentModel.id, AssignmentModel.operation_id)
            .filter(
                AssignmentModel.operation_id.in_(select(operation_ids_subquery.c.id))
            )
            .subquery()
        )
        return message_ids_subquery

    def get_assignments_by_operation_id(
        self, operation_id: int
    ) -> Sequence[AssignmentModel]:
        stmt = select(AssignmentModel).where(
            AssignmentModel.operation_id == operation_id
        )
        assignments = self.session.execute(stmt).scalars().all()
        return assignments

    def get_user_assignments(self, email: str):
        stmt = select(AssignmentModel).where(
            or_(
                AssignmentModel.assigned_to_email == email,
                AssignmentModel.created_by_email == email,
            )
        )

        result = self.session.execute(stmt).scalars().all()
        return result

    def delete_assignment_from_db(self, assignment_id: int):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        assignment = self.session.scalar(stmt).first()
        self.session.delete(assignment)
        self.session.flush()

    def get_all_workflow_ids(self):
        stmt = select(AssignmentModel.pneumatic_id).distinct()
        workflow_ids = self.session.execute(stmt).scalars().all()
        return workflow_ids

    def get_all(self):
        stmt = select(AssignmentModel).order_by(AssignmentModel.created_at.desc())
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_assignment_by_id(self, assignment_id: int):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        result = self.session.execute(stmt).scalar()
        if not result:
            raise AssignmentNotFound
        return result

    def get_camunda_assignments(self):
        stmt = select(AssignmentModel).where(AssignmentModel.business_key.isnot(None))
        result = self.session.execute(stmt).scalars().all()
        return result

    def update_camunda_assignment(
        self, assignment_id: int, update_data: CamundaAssignmentUpdateForm
    ):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        result = self.session.execute(stmt).scalar()
        if result:
            result.responsibles = update_data.responsibles
            result.title = update_data.title
            result.content = update_data.content
            result.control_date = update_data.control_date
            result.task_link = update_data.task_link
            result.is_urgent = update_data.is_urgent
            self.session.flush()
            return result
        else:
            raise AssignmentNotFound

    def change_assignment_status(self, assignment_id: int, status: str):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        result = self.session.execute(stmt).scalar()
        if result:
            result.status = status
        else:
            raise AssignmentNotFound

    def create_camunda_assignment(
        self, assignment: CreateCamundaAssignmentDTO, message_id: int | None = None
    ) -> AssignmentModel:
        new_assignment = AssignmentModel(
            business_key=assignment.business_key,
            title=assignment.title,
            content=assignment.content,
            responsibles=[i.lower() for i in assignment.responsibles],
            owners=[i.lower() for i in assignment.owners],
            control_date=assignment.control_date,
            is_urgent=assignment.is_urgent,
            operation_id=assignment.operation_id,
            message_id=message_id,
            status=assignment.status,
        )
        self.session.add(new_assignment)
        self.session.flush()
        return new_assignment

    def update_business_key(self, assignment_id: int, business_key: str):
        stmt = (
            update(AssignmentModel)
            .where(AssignmentModel.id == assignment_id)
            .values(business_key=business_key)
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_assignment_by_business_key(self, business_key: str):
        stmt = select(AssignmentModel).where(
            AssignmentModel.business_key == business_key
        )
        result = self.session.execute(stmt).scalar()
        return result

    def get_camunda_assignments_by_email(self, email: str):
        stmt = select(AssignmentModel).where(AssignmentModel.responsibles.in_([email]))
        result = self.session.execute(stmt).scalars().all()
        return result

    def update_task_link(self, assignment_id: int, task_link: str):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        result = self.session.execute(stmt).scalar()
        if result:
            result.task_link = task_link
        else:
            raise AssignmentNotFound

    def update_assignment_file_url(self, assignment_id: int, file_url: str):
        stmt = select(AssignmentModel).where(AssignmentModel.id == assignment_id)
        result = self.session.execute(stmt).scalar()
        if result:
            result.file_url = file_url
        else:
            raise AssignmentNotFound
