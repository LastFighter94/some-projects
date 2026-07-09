from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.camunda.camunda_assignments import CamundaAssignmentResponse
from schemas.camunda.camunda_assignments import CamundaAssignmentsListResponse
from schemas.messages_assignments.assignment import AssignmentResponse


@dataclass
class GetAllCamundaAssignmentsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> CamundaAssignmentsListResponse:
        with self.uow_manager as uow:
            assignments = uow.assignments.get_camunda_assignments()
            pydantic_objs = [
                CamundaAssignmentResponse.model_validate(assignment)
                for assignment in assignments
            ]
            return CamundaAssignmentsListResponse(items=pydantic_objs)


@dataclass
class GetCamundaAssignmentsByIdUseCase:
    uow_manager: SyncUnitOfWorkManager
    assignment_id: int

    def __call__(self) -> AssignmentResponse:
        with self.uow_manager as uow:
            result = uow.assignments.get_assignment_by_id(
                assignment_id=self.assignment_id
            )
            result = AssignmentResponse.model_validate(result)
            return result


@dataclass
class GetCamundaAssignmentsByEmailUseCase:
    uow_manager: SyncUnitOfWorkManager
    email: str

    def __call__(self) -> CamundaAssignmentsListResponse:
        with self.uow_manager as uow:
            self.email = "{" + self.email + "}"
            assignments = uow.assignments.get_camunda_assignments_by_email(
                email=self.email
            )
            pydantic_objs = [
                CamundaAssignmentResponse.model_validate(assignment)
                for assignment in assignments
            ]
            return CamundaAssignmentsListResponse(items=pydantic_objs)


@dataclass
class GetAssignmentStatusUseCase:
    uow_manager: SyncUnitOfWorkManager
    camunda_business_key: str

    def __call__(self):
        with self.uow_manager as uow:
            result = uow.assignments.get_assignment_by_business_key(
                self.camunda_business_key
            ).status
            return result
