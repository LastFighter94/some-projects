import os
from dataclasses import dataclass
from datetime import datetime
from http import HTTPStatus

import transliterate
from fastapi import UploadFile

from clients.camunda_notifications import CamundaNotificationClient
from clients.nextcloud_client import NextCloudClient
from clients.nextcloud_client import NOT_ALLOWED_NEXTCLOUD_EXTENSIONS
from database.unit_of_work import SyncUnitOfWorkManager
from enums.camunda_process_type import CamundaProcessType
from exceptions.api import AssignmentNotFound
from exceptions.api import DownloadFileLengthError
from exceptions.api import FileReplacementNotAllowed
from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from exceptions.api import UserNotFound
from models import CamundaQueryReportModel
from schemas.camunda.camunda import CamundaDocsDTO
from services.auth_tokens import AuthUser


@dataclass
class UploadCamundaFileUseCase:
    uow_manager: SyncUnitOfWorkManager
    camunda_id: str
    files: list[UploadFile]
    host: str
    user: AuthUser

    def __call__(self):
        with self.uow_manager as uow:
            camunda_assignment = uow.camunda.get_camunda_files_assignment_by_key(
                self.camunda_id
            )
            if not camunda_assignment:
                raise AssignmentNotFound

            self.validator(camunda_assignment)

            if camunda_assignment.actual_uploaded_file_names_list:
                uploaded_file_names = camunda_assignment.actual_uploaded_file_names_list
            else:
                uploaded_file_names = []

            nextcloud_client = NextCloudClient()
            for file in self.files:
                masked_file_name = f"{camunda_assignment.file_name}_{camunda_assignment.completion_date}_{file.filename}"
                file_name_to_upload = self.transliterate_filename(file.filename)
                filename, ext = os.path.splitext(file_name_to_upload)
                file_name_to_upload = (
                    f"{filename}_{camunda_assignment.completion_date}{ext}"
                )
                file_name_to_upload = file_name_to_upload.replace("/", "_")
                file_name_to_upload = file_name_to_upload.replace("\\", "_")
                if len(file_name_to_upload) > 255:
                    raise DownloadFileLengthError

                r = nextcloud_client.upload_file(
                    camunda_assignment.file_path, file_name_to_upload, file
                )

                if (
                    r.status_code == HTTPStatus.CREATED
                    or r.status_code == HTTPStatus.NO_CONTENT
                ):
                    uploaded_file_names.append(masked_file_name)
                    file_url = self.get_file_url(camunda_assignment)

                    open_cloud_link = nextcloud_client.get_public_open_cloud_link(
                        camunda_assignment.file_path, file_name_to_upload
                    )

                    uow.camunda.change_file_status(
                        self.camunda_id, uploaded_file_names, file_url
                    )
                    self.add_camunda_docs(
                        file,
                        open_cloud_link,
                        camunda_assignment,
                        masked_file_name,
                        file_name_to_upload,
                        nextcloud_client,
                    )

                    prepared_data_for_camunda = self.get_response_message(
                        camunda_assignment
                    )
                    self.send_notification_to_camunda(prepared_data_for_camunda)

                elif r.status_code == HTTPStatus.NOT_FOUND:
                    raise FileUploadFailed("Неправильный путь к файлу в Nextcloud")
                else:
                    raise FileUploadFailed(
                        f"Status code: {file.filename}, {r.status_code}, {r.text}"
                    )

        return {
            "message": f"Файл(-ы) {', '.join([i.filename for i in self.files])} успешно загружен(-ы) в Nextcloud!"
        }

    @staticmethod
    def transliterate_filename(file_name: str):
        """
        Переводит имя файла в транслитерацию
        """
        return transliterate.translit(file_name, "ru", reversed=True)

    @staticmethod
    def send_notification_to_camunda(prepared_data_for_camunda: dict):
        camunda_notification = CamundaNotificationClient(
            data=prepared_data_for_camunda,
            process_type=CamundaProcessType.upload_camunda_file,
        )
        camunda_notification.sent_notification_to_camunda()

    def add_camunda_docs(
        self,
        file: UploadFile,
        open_cloud_link: str,
        camunda_assignment: CamundaQueryReportModel,
        masked_file_name: str,
        file_name_to_upload: str,
        nextcloud_client: NextCloudClient,
    ):
        """
        Добавляем документы в таблицу camunda_docs
        """
        with self.uow_manager as uow:
            camunda_local_id = uow.camunda.get_camunda_files_assignment_by_key(
                self.camunda_id
            ).id
            try:
                user_id = uow.users.get_by_work_email(self.user.work_email).id
                responsibles_names = [
                    uow.users.get_by_work_email(user).id
                    for user in camunda_assignment.responsibles
                ]
            except AttributeError:
                full_path = os.path.join(
                    camunda_assignment.file_path, file_name_to_upload
                )
                nextcloud_client.delete_file(full_path)
                raise UserNotFound("Ответственный пользователь не найден в базе данных")
            download_file_link = uow.camunda.get_camunda_files_assignment_by_key(
                camunda_assignment.camunda_id
            ).file_url

        new_camunda_docs = CamundaDocsDTO(
            actual_uploaded_file_name=file.filename,
            mask_file_name=masked_file_name,
            open_cloud_link=open_cloud_link,
            created_by_id=user_id,
            updated_by_id=user_id,
            report_id=camunda_local_id,
            document_id=camunda_assignment.document_id,
            file_creation_date=camunda_assignment.file_creation_date,
            download_file_link=download_file_link,
            responsibles=responsibles_names,
            download_file_name=file_name_to_upload,
        )
        with self.uow_manager as uow:
            uow.camunda.create_camunda_docs(new_camunda_docs)

    def validator(self, camunda_assignment: CamundaQueryReportModel):
        """
        Валидатор исходных данных
        """
        if camunda_assignment.file_creation_date is not None:
            is_valid_time = self.validate_upload_time(
                camunda_assignment.file_creation_date
            )
            if not is_valid_time:
                raise FileReplacementNotAllowed

        for file in self.files:
            if (
                os.path.splitext(file.filename.lower())[1]
                in NOT_ALLOWED_NEXTCLOUD_EXTENSIONS
            ):
                raise InvalidFileType

    @staticmethod
    def validate_upload_time(file_creation_date: datetime) -> bool:
        """
        Повторную загрузку файлов можно осуществить только в тот же день, когда была
        произведена первая загрузка.
        """

        control_date = file_creation_date.replace(hour=23, minute=59, second=59)

        if datetime.now() > control_date:
            return False

        return True

    def get_file_url(self, requested_assignment: CamundaQueryReportModel) -> str:
        """
        Возвращает ссылку для скачивания файла из Nextcloud.
        """
        removed_host = self.host.split("/")[:-1]
        host = "/".join(removed_host)
        host = host.replace("/api", "")
        return (
            f"{host}/api/v1/camunda/download?camunda_local_id={requested_assignment.id}"
        )

    def get_response_message(self, requested_assignment: CamundaQueryReportModel):
        """
        Подготовка json сообщения для Camunda
        """
        return {
            "businessKey": self.camunda_id,
            "messageName": "Event_File_Is_OK",
            "processVariables": {
                "filePath": {
                    "value": ", ".join(
                        [
                            os.path.join(requested_assignment.file_path, i)
                            for i in requested_assignment.actual_uploaded_file_names_list
                        ]
                    ),
                    "type": "String",
                },
                "fileDate": {
                    "value": str(requested_assignment.file_creation_date),
                    "type": "String",
                },
                "is_uploaded": {
                    "value": "True" if requested_assignment.is_uploaded else "False",
                    "type": "String",
                },
            },
        }
