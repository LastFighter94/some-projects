from fastapi import UploadFile

from exceptions.api import FileUploadFailed
from exceptions.api import InvalidFileType
from utils.file_crud import sync_path_exists
from utils.file_crud import sync_save_file
from utils.file_path import get_message_file_path

ALLOWED_EXTENSIONS = {".xlsx", ".xls", ".docx", ".doc", ".pdf", ".zip", ".txt"}


def save_message_file(file: UploadFile) -> tuple[str, str]:
    if not any(file.filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
        raise InvalidFileType

    file_path = get_message_file_path(file.filename)

    if file_path:
        sync_save_file(file_path, file.file)

    if not sync_path_exists(file_path):
        raise FileUploadFailed

    return file_path, file.filename
