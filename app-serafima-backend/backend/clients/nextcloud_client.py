import os
import xml.etree.ElementTree as et
from dataclasses import dataclass

import requests
from fastapi import UploadFile
from requests.auth import HTTPBasicAuth

from exceptions.api import AssignmentNotFound
from settings import config

NOT_ALLOWED_NEXTCLOUD_EXTENSIONS = {
    ".exe",
    ".bat",
    ".sh",
    ".cmd",
    ".msi",
    ".js",
    ".php",
    ".asp",
    ".jsp",
    ".pl",
}


@dataclass
class NextCloudClient:
    nextcloud_url = config.CAMUNDA.NEXTCLOUD_URL
    nextcloud_login = config.CAMUNDA.LOGIN
    nextcloud_password = config.CAMUNDA.PASSWORD

    def upload_file(self, file_path: str, file_name: str, file: UploadFile):
        """
        Загружает файл в Nextcloud.
        """
        r = requests.put(
            f"{self.nextcloud_url}/{file_path}/{file_name}",
            data=file.file,
            auth=HTTPBasicAuth(self.nextcloud_login, self.nextcloud_password),
            verify=False,
        )
        return r

    def get_public_open_cloud_link(self, file_path: str, file_name: str):
        """
        Возвращает публичную ссылку для открытия файла в Nextcloud.
        """
        full_filepath = os.path.join(file_path, file_name)
        nextcloud_url = "https://nextcloud.dl.irkutskoil.ru"

        share_url = f"{nextcloud_url}/ocs/v2.php/apps/files_sharing/api/v1/shares"
        headers = {
            "OCS-APIRequest": "true",
            "Content-Type": "application/json",
        }

        data = {
            "path": full_filepath,  # Путь к файлу
            "shareType": 3,  # Тип доступа: 3 — публичная ссылка
            "permissions": 1,  # Права доступа: 1 — только просмотр
        }
        response = requests.post(
            share_url,
            headers=headers,
            json=data,
            auth=HTTPBasicAuth(self.nextcloud_login, self.nextcloud_password),
            verify=False,
        )

        if response.status_code == 207 or response.status_code == 200:
            open_cloud_url = self.get_open_cloud_public_link_from_xml(response.text)
            return open_cloud_url
        else:
            raise AssignmentNotFound(
                "Не удалось получить публичную ссылку на файл в Nextcloud"
            )

    @staticmethod
    def get_open_cloud_public_link_from_xml(content):
        """
        Получаем публичную ссылку на файл из xml-ответа Nextcloud
        """
        root = et.fromstring(content)
        file_url = root.find(".//url").text
        return file_url

    def get_open_cloud_link(self, file_path: str, file_name: str) -> str:
        """
        Возвращает ссылку для открытия файла в Nextcloud.
        """
        full_filepath = os.path.join(file_path, file_name)
        nextcloud_url = "https://nextcloud.dl.irkutskoil.ru"

        headers = {"Content-Type": "application/xml; charset=utf-8"}
        xml_body = """<?xml version="1.0"?>
        <d:propfind xmlns:d="DAV:" xmlns:oc="http://owncloud.org/ns" xmlns:nc="http://nextcloud.org/ns">
          <d:prop>
            <d:getlastmodified />
            <d:getetag />
            <d:getcontenttype />
            <d:resourcetype />
            <oc:fileid />
            <oc:permissions />
            <oc:size />
            <d:getcontentlength />
            <nc:has-preview />
            <oc:favorite />
            <oc:comments-unread />
            <oc:owner-display-name />
            <oc:share-types />
          </d:prop>
        </d:propfind>"""

        response = requests.request(
            "PROPFIND",
            f"{nextcloud_url}/remote.php/webdav/{full_filepath}",
            headers=headers,
            data=xml_body.encode("utf-8"),
            auth=HTTPBasicAuth(self.nextcloud_login, self.nextcloud_password),
            verify=False,
        )

        if response.status_code == 207 or response.status_code == 200:
            file_id = self.get_file_id_from_xml(response.text)
        else:
            raise AssignmentNotFound(
                "Не удалось получить информацию о файле в Nextcloud"
            )
        nextcloud_open_link = (
            f"{nextcloud_url}/apps/files/files/{file_id}?dir=/{file_path}&openfile=true"
        )
        return nextcloud_open_link

    @staticmethod
    def get_file_id_from_xml(content):
        """
        Получаем id файла из xml-ответа Nextcloud
        """
        root = et.fromstring(content)
        file_id = root.find(".//{http://owncloud.org/ns}fileid").text
        return file_id

    def get_file(self, full_filepath: str):
        """
        Получает файл из Nextcloud.
        """
        response = requests.get(
            url=f"{self.nextcloud_url}/{full_filepath}",
            auth=HTTPBasicAuth(self.nextcloud_login, self.nextcloud_password),
            verify=False,
        )
        return response

    def delete_file(self, full_filepath: str):
        """
        Удаляет файл из Nextcloud.
        """
        response = requests.delete(
            f"{self.nextcloud_url}/{full_filepath}",
            auth=HTTPBasicAuth(self.nextcloud_login, self.nextcloud_password),
            verify=False,
        )
        return response
