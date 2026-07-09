from dataclasses import dataclass
from datetime import datetime

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvalidDateError
from schemas.camunda.camunda import CamundaHandlerForm
from schemas.camunda.camunda import CamundaResponse


@dataclass
class UploadCamundaAssignmentUseCase:
    uow_manager: SyncUnitOfWorkManager
    creation_data: CamundaHandlerForm

    def __call__(self) -> CamundaResponse:
        self.convert_responsibles_owners_to_list()
        self.convert_completion_date_to_date()
        self.creation_data.file_name = self.creation_data.file_name.replace("/", "_")
        with self.uow_manager as uow:
            try:
                new_camunda_assignment = uow.camunda.upload_camunda_assignment(
                    self.creation_data
                )
            except Exception:
                raise "Не удалось загрузить задание из Camunda!"
            pydantic_obj = CamundaResponse.model_validate(new_camunda_assignment)
            return pydantic_obj

    def convert_responsibles_owners_to_list(self) -> None:
        self.creation_data.responsibles = self.creation_data.responsibles.split(",")
        self.creation_data.owners = self.creation_data.owners.split(",")

    def convert_completion_date_to_date(self):
        try:
            self.creation_data.completion_date = datetime.strptime(
                self.creation_data.completion_date, "%Y-%m-%d"
            )
        except Exception:
            raise InvalidDateError
