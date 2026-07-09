from dataclasses import dataclass

from clients.camunda_notifications import CamundaNotificationClient
from database.unit_of_work import SyncUnitOfWorkManager
from enums.camunda_process_type import CamundaProcessType
from models.messages_assignments.assignments import CamundaStatus
from schemas.camunda.camunda_assignments import CamundaAssignmentResponse
from schemas.camunda.camunda_assignments import CamundaAssignmentUpdateForm


@dataclass
class UpdateCamundaAssignmentUseCase:
    uow_manager: SyncUnitOfWorkManager
    camunda_assignment_id: int
    update_data: CamundaAssignmentUpdateForm

    def __call__(self) -> CamundaAssignmentResponse:
        with self.uow_manager as uow:
            if isinstance(self.update_data.responsibles, str):
                self.update_data.responsibles = self.update_data.responsibles.split(
                    ", "
                )
            updated_assignment = uow.assignments.update_camunda_assignment(
                self.camunda_assignment_id, self.update_data
            )
            pydantic_obj = CamundaAssignmentResponse.model_validate(updated_assignment)
            return pydantic_obj


@dataclass
class FinishCamundaAssignmentUseCase:
    uow_manager: SyncUnitOfWorkManager
    camunda_assignment_id: int

    def __call__(self) -> None:
        with self.uow_manager as uow:
            uow.assignments.change_assignment_status(
                self.camunda_assignment_id, status=CamundaStatus.CLOSED
            )
            prepared_data_for_camunda = self.prepare_data_for_camunda()
            self.send_notification_to_camunda(prepared_data_for_camunda)

    def prepare_data_for_camunda(self):
        with self.uow_manager as uow:
            business_key = uow.assignments.get_assignment_by_id(
                self.camunda_assignment_id
            ).business_key
            data = {
                "businessKey": str(business_key),
                "withVariablesInReturn": True,
                "messageName": "Assignment_completed",
                "variables": {"entity_type": {"value": "поручение", "type": "String"}},
            }
            return data

    @staticmethod
    def send_notification_to_camunda(prepared_data_for_camunda):
        camunda_notification = CamundaNotificationClient(
            data=prepared_data_for_camunda,
            process_type=CamundaProcessType.finish_assignment_process,
        )
        camunda_notification.sent_notification_to_camunda()
