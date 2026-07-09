import os
from dataclasses import dataclass
from http import HTTPStatus

from clients.nextcloud_client import NextCloudClient
from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import FileUploadFailed
from schemas.camunda.camunda import CamundaFileResponse
from settings import config


@dataclass
class DownloadCamundaFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    camunda_local_id: int
    file_name: str

    def __call__(self):
        with self.uow_manager as uow:
            camunda_id = uow.camunda.get_camunda_assignment_by_id(
                self.camunda_local_id
            ).camunda_id
            camunda_assignment = uow.camunda.get_camunda_files_assignment_by_key(
                camunda_id
            )
            client = NextCloudClient()
            file_path = os.path.join(camunda_assignment.file_path, self.file_name)
            response = client.get_file(file_path)

            if response.status_code == HTTPStatus.OK:
                try:
                    result = self.save_file(response)
                except Exception as e:
                    raise FileUploadFailed(f"Ошибка загрузки файла: {e}")
                return result
            else:
                raise FileUploadFailed(f"Не удалось загрузить файл: {self.file_name}")

    def save_file(self, response):
        os.makedirs(config.CAMUNDA_FILES_UPLOAD_DIRECTORY, exist_ok=True)
        path_to_save = os.path.join(
            config.CAMUNDA_FILES_UPLOAD_DIRECTORY, self.file_name
        )
        with open(path_to_save, "wb") as file:
            file.write(response.content)
            return CamundaFileResponse(
                file_path=path_to_save,
                file_name=self.file_name,
            )


@dataclass
class GetDownloadFilesNames:
    uow_manager: SyncUnitOfWorkManager
    camunda_local_id: int

    def __call__(self):
        with self.uow_manager as uow:
            filenames = uow.camunda.get_camunda_assignment_by_id(self.camunda_local_id)
            result = filenames.actual_uploaded_file_names_list
            return result
