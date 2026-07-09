import pytest
from factories import CheckpointFactory
from fastapi import status


pytestmark = pytest.mark.truncate


def test_updating_checkpoint(client, sync_get_checkpoint_by_id):
    # Arrange
    payload = {
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    checkpoint = CheckpointFactory()

    # Act
    response = client.patch(f"/api/v1/checkpoints/{checkpoint.id}", json=payload)

    # Assert
    assert response.status_code == status.HTTP_200_OK

    checkpoint_from_db = sync_get_checkpoint_by_id(checkpoint.id)
    assert checkpoint_from_db.name == payload["name"]
    assert checkpoint_from_db.description == payload["description"]

    content = response.json()
    assert content["id"] == checkpoint.id
    assert content["name"] == payload["name"]
    assert content["description"] == payload["description"]
