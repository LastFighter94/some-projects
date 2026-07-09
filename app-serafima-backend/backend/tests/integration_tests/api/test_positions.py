import pytest
from fastapi import status

from factories import PositionFactory
from schemas.users.position import PositionCreate
from schemas.users.position import PositionResponse

POSITIONS_API_URL = "/api/v1/positions/"


pytestmark = pytest.mark.truncate


def test_get_all_positions(client):
    # Arrange
    PositionFactory.create_batch(size=3)

    # Act
    response = client.get(POSITIONS_API_URL)

    # Assert
    assert response.status_code == status.HTTP_200_OK

    positions = response.json()["positions"]
    assert len(positions) == 3


def test_get_position_by_id(client):
    # Arrange
    position = PositionFactory()

    # Act
    response = client.get(POSITIONS_API_URL + f"{position.id}")

    # Assert
    assert response.status_code == status.HTTP_200_OK

    position_from_resp = response.json()
    assert position.id == position_from_resp["id"]
    assert position.name == position_from_resp["name"]


def test_delete_position_by_id(client, get_position_by_id):
    # Arrange
    position = PositionFactory()

    # Act
    response = client.delete(POSITIONS_API_URL + f"{position.id}")

    # Assert
    assert response.status_code == status.HTTP_204_NO_CONTENT

    deleted_position = get_position_by_id(position.id)
    assert deleted_position.is_deleted is True


def test_create_position__true(client, get_position_by_id):
    # Arrange
    data_to_create = {"name": "Test"}

    # Act
    response = client.post(
        POSITIONS_API_URL,
        json=data_to_create,
        headers={"Content-Type": "application/json"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    position_from_resp = response.json()
    assert position_from_resp["name"] == data_to_create["name"]

    created_position = get_position_by_id(position_from_resp["id"])
    assert created_position.name == data_to_create["name"]


def test_create_position__false(client):
    # Arrange
    position = PositionFactory()
    data_to_create = {"name": position.name}

    # Act
    response = client.post(
        POSITIONS_API_URL,
        json=data_to_create,
        headers={"Content-Type": "application/json"},
    )

    # Assert
    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert f"(name)=({position.name})" in response.json()["detail"]
