import requests
from loguru import logger

from enums.camunda_process_type import CamundaProcessType


class CamundaNotificationClient:
    def __init__(self, data: dict, process_type: CamundaProcessType):
        self.data = data
        self.process_type = process_type
        self.headers = {"content-type": "application/json", "charset": "utf-8"}
        self.urls_dict = {
            process_type.start_assignment_process: "https://camunda.irkutskoil.ru/engine-rest/process-definition/key/Assignment_process/start",
            process_type.finish_assignment_process: "https://camunda.irkutskoil.ru/engine-rest/message",
            process_type.upload_camunda_file: "https://camunda.irkutskoil.ru/engine-rest/message",
        }

    def sent_notification_to_camunda(self):
        r = requests.post(
            self.urls_dict[self.process_type],
            json=self.data,
            headers=self.headers,
        )
        logger.info(f"Status code: {r.status_code}")
        logger.info(f"Json sended: {self.data}")
        logger.info(f"Response text: {r.text}")
