import pytest
from factories import StorageFactory
from fastapi import status

STORAGE_URL = "/api/v1/storage"

pytestmark = pytest.mark.truncate


def test_create_storage(client, get_storage_by_name):
    # Arrange
    test_name = "test_storage"
    test_data = {"test": "data"}

    # Act
    response = client.post(f"{STORAGE_URL}?name={test_name}", json=test_data)

    # Assert
    assert response.status_code == status.HTTP_200_OK
    response_content = response.json()
    assert response_content["name"] == test_name
    assert response_content["data"] == test_data

    storage_from_db = get_storage_by_name(test_name)
    assert storage_from_db.name == test_name
    assert storage_from_db.data == test_data


def test_get_storage_by_name(client):
    # Arrange
    test_name = "test_storage"
    test_data = {"test": "data"}
    StorageFactory(name=test_name, data=test_data)

    # Act
    response = client.get(f"{STORAGE_URL}/{test_name}")

    # Assert
    assert response.status_code == status.HTTP_200_OK
    response_content = response.json()
    assert response_content["name"] == test_name
    assert response_content["data"] == test_data


def test_get_storage_by_name_with_wrong_name(client):
    not_existing_name = "not_existing_name"

    response = client.get(f"{STORAGE_URL}/{not_existing_name}")

    assert response.status_code == status.HTTP_404_NOT_FOUND


def test_get_names(client):
    # Arrange
    StorageFactory(name="test_storage1", data={"test": "data"})
    StorageFactory(name="test_storage2", data={"test": "data"})
    StorageFactory(name="test_storage3", data={"test": "data"})

    # Act
    response = client.get(f"{STORAGE_URL}/names")

    # Assert
    assert response.status_code == status.HTTP_200_OK
    assert response.json() == ["test_storage1", "test_storage2", "test_storage3"]


def test_update_storage(client, get_storage_by_name):
    # Arrange
    test_name = "test_storage"
    new_data = {"test": "new_data"}
    StorageFactory(name=test_name, data={"test": "data"})

    # Act
    response = client.put(f"{STORAGE_URL}/{test_name}", json=new_data)

    # Assert
    assert response.status_code == status.HTTP_200_OK
    response_content = response.json()
    assert response_content["name"] == test_name
    assert response_content["data"] == new_data

    storage_from_db = get_storage_by_name(test_name)
    assert storage_from_db.name == test_name
    assert storage_from_db.data == new_data


def test_delete_storage(client, get_storage_by_name):
    # Arrange
    test_name = "test_storage"
    StorageFactory.create(name=test_name, data={"test": "data"})

    # Act
    response = client.delete(f"{STORAGE_URL}/{test_name}")

    # Assert
    assert response.status_code == status.HTTP_200_OK
    storages_from_db = get_storage_by_name(test_name)
    assert storages_from_db is None
