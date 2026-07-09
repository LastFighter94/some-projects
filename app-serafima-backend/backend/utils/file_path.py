from datetime import datetime
from datetime import timezone

from settings import config


FILE_DATA_FORMAT = "%d_%m_%Y_%H_%M_%S"


def get_un_passport_path(invest_project_id: int, filename: str):
    prefix = datetime.now(timezone.utc).strftime(FILE_DATA_FORMAT)

    path = "{base_dir}/{invest_project_id}/{prefix}_{filename}".format(
        base_dir=config.UN_PASSPORTS_UPLOAD_DIRECTORY,
        invest_project_id=invest_project_id,
        prefix=prefix,
        filename=filename,
    )
    path = path.replace(" ", "_")
    return path


def get_checkpoint_file_path(project_id: int, filename: str):
    prefix = datetime.now(timezone.utc).strftime(FILE_DATA_FORMAT)

    path = "{base_dir}/{project_id}/{prefix}_{filename}".format(
        base_dir=config.CHECKPOINT_FILES_UPLOAD_DIRECTORY,
        project_id=project_id,
        prefix=prefix,
        filename=filename,
    )
    path = path.replace(" ", "_")
    return path


def get_message_file_path(filename: str):
    prefix = datetime.now(timezone.utc).strftime(FILE_DATA_FORMAT)

    path = "{base_dir}/{prefix}_{filename}".format(
        base_dir=config.MESSAGES_FILES_UPLOAD_DIRECTORY,
        prefix=prefix,
        filename=filename,
    )
    path = path.replace(" ", "_")
    return path


def get_project_percent_file_path(filename: str):
    prefix = datetime.now(timezone.utc).strftime("%d_%m_%Y_%H_%M")

    path = "{base_dir}/{prefix}_{filename}".format(
        base_dir=config.PROJECT_PERCENT_FILES_UPLOAD_DIRECTORY,
        prefix=prefix,
        filename=filename,
    )
    path = path.replace(" ", "_")
    return path


def get_capex_file_path(filename: str):
    prefix = datetime.now(timezone.utc).strftime("%d_%m_%Y_%H_%M")

    path = "{base_dir}/{prefix}_{filename}".format(
        base_dir=config.CAPEX_FILES_UPLOAD_DIRECTORY,
        prefix=prefix,
        filename=filename,
    )
    path = path.replace(" ", "_")
    return path


def get_camunda_file_path(filename: str, camunda_id: str):
    path = "{base_dir}/{camunda_id}_{filename}".format(
        base_dir=config.CAMUNDA_FILES_UPLOAD_DIRECTORY,
        filename=filename,
        camunda_id=camunda_id,
    )
    path = path.replace(" ", "_")
    return path
