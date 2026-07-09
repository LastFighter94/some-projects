from enum import StrEnum


class CamundaProcessType(StrEnum):
    start_assignment_process = "start_assignment_process"
    finish_assignment_process = "finish_assignment_process"
    upload_camunda_file = "upload_camunda_file"
