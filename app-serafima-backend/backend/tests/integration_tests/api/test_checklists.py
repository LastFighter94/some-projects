import pytest
from factories import ChecklistFactory
from factories import CheckpointFactory
from factories import ProjectFactory
from fastapi import status
from helpers.checklists import assert_checklist_model_and_checklist_data
from helpers.checkpoints import assert_checkpoints_equal

from enums.checklist_state import ChecklistState
from enums.project_gate import ProjectGate
from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages


pytestmark = pytest.mark.truncate


def test_get_all_checklists(client):
    # Arrange
    active_checklist = ChecklistFactory(state=ChecklistState.ACTIVE)
    other_active_checklist = ChecklistFactory(state=ChecklistState.ACTIVE)
    archive_checklist = ChecklistFactory(state=ChecklistState.ARCHIVE)
    draft_checklist = ChecklistFactory(state=ChecklistState.DRAFT)

    # Act
    resp = client.get("/api/v1/checklists")

    # Assert
    assert resp.status_code == status.HTTP_200_OK
    checklists_from_resp = resp.json()["checklists"]
    assert len(checklists_from_resp) == 4

    assert_checklist_model_and_checklist_data(
        expected=active_checklist, fact=checklists_from_resp[0]
    )
    assert_checklist_model_and_checklist_data(
        expected=other_active_checklist, fact=checklists_from_resp[1]
    )
    assert_checklist_model_and_checklist_data(
        expected=archive_checklist, fact=checklists_from_resp[2]
    )
    assert_checklist_model_and_checklist_data(
        expected=draft_checklist, fact=checklists_from_resp[3]
    )


def test_checklists_filter_by_gate(client):
    # Arrange
    expected_checklist_1 = ChecklistFactory(gate=ProjectGate.TWO)
    expected_checklist_2 = ChecklistFactory(gate=ProjectGate.TWO)
    ChecklistFactory(gate=ProjectGate.ONE)
    ChecklistFactory(gate=ProjectGate.THREE)

    # Act
    resp = client.get("/api/v1/checklists", params={"gate": ProjectGate.TWO})

    # Arrange
    assert resp.status_code == status.HTTP_200_OK
    checklists_from_resp = resp.json()["checklists"]
    assert len(checklists_from_resp) == 2

    assert_checklist_model_and_checklist_data(
        expected=expected_checklist_1, fact=checklists_from_resp[0]
    )
    assert_checklist_model_and_checklist_data(
        expected=expected_checklist_2, fact=checklists_from_resp[1]
    )


def test_checklists_filter_by_state(client):
    # Arrange
    expected_checklist_1 = ChecklistFactory(state=ChecklistState.ACTIVE)
    expected_checklist_2 = ChecklistFactory(state=ChecklistState.ACTIVE)
    ChecklistFactory(state=ChecklistState.DRAFT)
    ChecklistFactory(state=ChecklistState.ARCHIVE)

    # Act
    resp = client.get("/api/v1/checklists", params={"state": ChecklistState.ACTIVE})

    # Assert
    assert resp.status_code == status.HTTP_200_OK
    checklists_from_resp = resp.json()["checklists"]
    assert len(checklists_from_resp) == 2

    assert_checklist_model_and_checklist_data(
        expected=expected_checklist_1, fact=checklists_from_resp[0]
    )
    assert_checklist_model_and_checklist_data(
        expected=expected_checklist_2, fact=checklists_from_resp[1]
    )


def test_creating_checklist_draft(client, sync_get_checklist_by_id):
    # Arrange
    payload = {
        "gate": ProjectGate.THREE,
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }

    # Act
    resp = client.post("/api/v1/checklists", json=payload)

    # Assert
    assert resp.status_code == status.HTTP_200_OK
    checklist_from_db = sync_get_checklist_by_id(resp.json()["id"])
    assert checklist_from_db.gate == payload["gate"]
    assert checklist_from_db.name == payload["name"]
    assert checklist_from_db.description == payload["description"]
    assert checklist_from_db.state == ChecklistState.DRAFT


@pytest.mark.parametrize(
    "payload, expected_code",
    [
        (
            {
                "gate": ProjectGate.ONE,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_422_UNPROCESSABLE_ENTITY,
        ),
        (
            {
                "gate": ProjectGate.TWO,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_200_OK,
        ),
        (
            {
                "gate": ProjectGate.THREE,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_200_OK,
        ),
        (
            {
                "gate": ProjectGate.FOUR,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_200_OK,
        ),
        (
            {
                "gate": ProjectGate.FIVE,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_200_OK,
        ),
        (
            {
                "gate": ProjectGate.SIX,
                "name": "Тестовое название",
                "description": "Тестовое описание",
            },
            status.HTTP_422_UNPROCESSABLE_ENTITY,
        ),
    ],
)
def test_creating_checklist_for_different_gates(client, payload, expected_code):
    resp = client.post("/api/v1/checklists", json=payload)
    assert resp.status_code == expected_code


def test_activate_checklist_draft(client, sync_get_checklist_by_id):
    # Arrange
    checkpoint = CheckpointFactory()
    draft_checklist = ChecklistFactory(
        state=ChecklistState.DRAFT, gate=ProjectGate.THREE, checkpoints=[checkpoint]
    )
    active_checklist = ChecklistFactory(
        state=ChecklistState.ACTIVE, gate=ProjectGate.THREE
    )

    # Act
    resp = client.post(f"/api/v1/checklists/{draft_checklist.id}/activate")

    # Assert
    assert resp.status_code == status.HTTP_200_OK

    draft_checklist_from_db = sync_get_checklist_by_id(draft_checklist.id)
    assert draft_checklist_from_db.state == ChecklistState.ACTIVE

    active_checklist_from_db = sync_get_checklist_by_id(active_checklist.id)
    assert active_checklist_from_db.state == ChecklistState.ARCHIVE


def test_activate_empty_checklist_draft(client, sync_get_checklist_by_id):
    # Arrange
    draft_checklist = ChecklistFactory(
        state=ChecklistState.DRAFT, gate=ProjectGate.THREE
    )

    # Act
    resp = client.post(f"/api/v1/checklists/{draft_checklist.id}/activate")

    # Assert
    assert resp.status_code == status.HTTP_409_CONFLICT
    content = resp.json()
    assert content["error_code"] == ErrorCodes.FAILED_TO_ACTIVATE
    assert content["detail"] == ErrorMessages.FAILED_TO_ACTIVATE


def test_activate_archive_checklist(client, sync_get_checklist_by_id):
    # Arrange
    checkpoint = CheckpointFactory()
    archive_checklist = ChecklistFactory(
        state=ChecklistState.DRAFT, gate=ProjectGate.THREE, checkpoints=[checkpoint]
    )
    active_checklist = ChecklistFactory(
        state=ChecklistState.ACTIVE, gate=ProjectGate.THREE
    )

    # Act
    resp = client.post(f"/api/v1/checklists/{archive_checklist.id}/activate")

    # Assert
    assert resp.status_code == status.HTTP_200_OK

    archive_checklist_from_db = sync_get_checklist_by_id(archive_checklist.id)
    assert archive_checklist_from_db.state == ChecklistState.ACTIVE

    active_checklist_from_db = sync_get_checklist_by_id(active_checklist.id)
    assert active_checklist_from_db.state == ChecklistState.ARCHIVE


def test_activate_active_checklist(client):
    # Arrange
    active_checklist = ChecklistFactory(
        state=ChecklistState.ACTIVE, gate=ProjectGate.THREE
    )

    # Act
    resp = client.post(f"/api/v1/checklists/{active_checklist.id}/activate")

    # Assert
    assert resp.status_code == status.HTTP_409_CONFLICT
    content = resp.json()
    assert content["error_code"] == ErrorCodes.FAILED_TO_ACTIVATE
    assert content["detail"] == ErrorMessages.FAILED_TO_ACTIVATE


def test_activate_draft_checklist_another_gate(client, sync_get_checklist_by_id):
    # Arrange
    checkpoint = CheckpointFactory()
    draft_checklist_4_gate = ChecklistFactory(
        state=ChecklistState.DRAFT, gate=ProjectGate.FOUR, checkpoints=[checkpoint]
    )
    active_checklist_3_gate = ChecklistFactory(
        state=ChecklistState.ACTIVE, gate=ProjectGate.THREE
    )

    # Act
    resp = client.post(f"/api/v1/checklists/{draft_checklist_4_gate.id}/activate")

    # Assert
    assert resp.status_code == status.HTTP_200_OK

    draft_checklist_from_db = sync_get_checklist_by_id(draft_checklist_4_gate.id)
    assert draft_checklist_from_db.state == ChecklistState.ACTIVE

    active_checklist_from_db = sync_get_checklist_by_id(active_checklist_3_gate.id)
    assert active_checklist_from_db.state == ChecklistState.ACTIVE


def test_activate_checklist_by_non_existent_id(client):
    non_existent_checklist_id = 99999

    resp = client.post(f"/api/v1/checklists/{non_existent_checklist_id}/activate")

    assert resp.status_code == status.HTTP_404_NOT_FOUND
    content = resp.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_FOUND


def test_update_checklist__true(client, sync_get_checklist_by_id):
    # Arrange
    payload = {
        "gate": ProjectGate.THREE,
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    checklist = ChecklistFactory(
        state=ChecklistState.DRAFT,
        gate=ProjectGate.FIVE,
    )

    # Act
    response = client.patch(f"/api/v1/checklists/{checklist.id}", json=payload)

    # Arrange
    updated_checklist = sync_get_checklist_by_id(checklist.id)
    assert updated_checklist.gate == payload["gate"]
    assert updated_checklist.name == payload["name"]
    assert updated_checklist.description == payload["description"]

    content = response.json()
    assert content["id"] == checklist.id
    assert content["gate"] == payload["gate"]
    assert content["name"] == payload["name"]
    assert content["description"] == payload["description"]


def test_update_checklist__false(client):
    # Arrange
    payload = {
        "gate": ProjectGate.THREE,
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    checklist = ChecklistFactory(
        state=ChecklistState.ACTIVE,
        gate=ProjectGate.FIVE,
    )

    # Act
    response = client.patch(f"/api/v1/checklists/{checklist.id}", json=payload)

    # Arrange
    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_DRAFT
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_DRAFT


def test_duplicate_checklist(
    client, sync_get_checklist_by_id, sync_get_checkpoints_on_checklist
):
    # Arrange
    first_checkpoint, second_checkpoint = CheckpointFactory.create_batch(size=2)
    checklist = ChecklistFactory(
        state=ChecklistState.DRAFT,
        gate=ProjectGate.THREE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )

    # Act
    response = client.post(f"/api/v1/checklists/{checklist.id}/duplicate")

    # Assert
    assert response.status_code == status.HTTP_201_CREATED
    duplicate_from_resp = response.json()
    assert checklist.id != duplicate_from_resp["id"]
    assert f"Копия_{checklist.name}" == duplicate_from_resp["name"]
    assert checklist.description == duplicate_from_resp["description"]
    assert checklist.gate == duplicate_from_resp["gate"]

    duplicate_from_db = sync_get_checklist_by_id(duplicate_from_resp["id"])
    assert duplicate_from_db.id == duplicate_from_resp["id"]
    assert duplicate_from_db.name == duplicate_from_resp["name"]
    assert duplicate_from_db.description == duplicate_from_resp["description"]
    assert duplicate_from_db.gate == duplicate_from_resp["gate"]

    checkpoints_of_checklist_duplicate = sync_get_checkpoints_on_checklist(
        checklist_id=duplicate_from_db.id
    )
    expected_checkpoint_ids = {first_checkpoint.id, second_checkpoint.id}
    fact_checkpoints_ids = {x.id for x in checkpoints_of_checklist_duplicate}

    assert expected_checkpoint_ids == fact_checkpoints_ids


def test_creating_checkpoint(
    client, sync_get_checkpoint_by_id, sync_get_checkpoints_on_checklist
):
    # Arrange
    payload = {
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    draft_checklist = ChecklistFactory(state=ChecklistState.DRAFT)

    # Act
    response = client.post(
        f"/api/v1/checklists/{draft_checklist.id}/checkpoints", json=payload
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    response_data = response.json()
    assert "id" in response_data

    checkpoint_id_from_response = response_data["id"]
    checkpoint_from_db = sync_get_checkpoint_by_id(checkpoint_id_from_response)

    assert checkpoint_from_db.name == payload["name"]
    assert checkpoint_from_db.description == payload["description"]

    checkpoints = sync_get_checkpoints_on_checklist(draft_checklist.id)
    assert len(checkpoints) == 1
    assert checkpoints[0].id == checkpoint_id_from_response


def test_creating_checkpoint_for_not_existing_checklist(client):
    payload = {
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }

    response = client.post("/api/v1/checklists/123/checkpoints", json=payload)

    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_FOUND


def test_creating_checkpoint_for_active_checklist(client):
    payload = {
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    active_checklist = ChecklistFactory(state=ChecklistState.ACTIVE)

    response = client.post(
        f"/api/v1/checklists/{active_checklist.id}/checkpoints", json=payload
    )

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_DRAFT
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_DRAFT


def test_creating_checkpoint_for_archive_checklist(client):
    payload = {
        "name": "Тестовое название",
        "description": "Тестовое описание",
    }
    archive_checklist = ChecklistFactory(state=ChecklistState.ARCHIVE)

    response = client.post(
        f"/api/v1/checklists/{archive_checklist.id}/checkpoints", json=payload
    )

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_DRAFT
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_DRAFT


def test_get_checklist_checkpoints(client):
    # Arrange
    checkpoint_1, checkpoint_2 = CheckpointFactory.create_batch(size=2)
    checklist_1 = ChecklistFactory(
        gate=ProjectGate.TWO,
        state=ChecklistState.DRAFT,
        checkpoints=[checkpoint_1, checkpoint_2],
    )
    checkpoint_3, checkpoint_4 = CheckpointFactory.create_batch(size=2)
    ChecklistFactory(
        gate=ProjectGate.TWO,
        state=ChecklistState.DRAFT,
        checkpoints=[checkpoint_3, checkpoint_4],
    )

    # Act
    response = client.get(f"/api/v1/checklists/{checklist_1.id}/checkpoints")

    # Assert
    assert response.status_code == status.HTTP_200_OK
    assert_checkpoints_equal(
        response.json()["checkpoints"], [checkpoint_1, checkpoint_2]
    )


def test_get_checkpoints_not_existing_checklist(client):
    not_existed_checklist_id = 99999

    response = client.get(f"/api/v1/checklists/{not_existed_checklist_id}/checkpoints")

    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_FOUND


def test_delete_checkpoints(client, sync_get_checkpoints_on_checklist):
    # Arrange
    checkpoint_1, checkpoint_2 = CheckpointFactory.create_batch(size=2)
    draft_checklist = ChecklistFactory(
        state=ChecklistState.DRAFT, checkpoints=[checkpoint_1, checkpoint_2]
    )

    # Act
    resp = client.delete(
        f"/api/v1/checklists/{draft_checklist.id}/checkpoints/{checkpoint_1.id}"
    )

    # Assert
    assert resp.status_code == status.HTTP_204_NO_CONTENT

    checkpoints_from_db = sync_get_checkpoints_on_checklist(draft_checklist.id)
    assert len(checkpoints_from_db) == 1

    (remaining_checkpoint,) = checkpoints_from_db
    assert remaining_checkpoint.id == checkpoint_2.id
    assert remaining_checkpoint.name == checkpoint_2.name
    assert remaining_checkpoint.description == checkpoint_2.description


def test_delete_checkpoints_not_existing_checklist(client):
    checkpoint = CheckpointFactory()
    not_existed_checklist_id = 99999

    response = client.delete(
        f"/api/v1/checklists/{not_existed_checklist_id}/checkpoints/{checkpoint.id}"
    )

    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_FOUND


def test_delete_checkpoints_active_checklist(client):
    checkpoint = CheckpointFactory()
    active_checklist = ChecklistFactory(
        state=ChecklistState.ACTIVE, checkpoints=[checkpoint]
    )

    response = client.delete(
        f"/api/v1/checklists/{active_checklist.id}/checkpoints/{checkpoint.id}"
    )

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_DRAFT
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_DRAFT


def test_delete_checkpoints_archive_checklist(client):
    checkpoint = CheckpointFactory()
    archive_checklist = ChecklistFactory(
        state=ChecklistState.ARCHIVE, checkpoints=[checkpoint]
    )

    response = client.delete(
        f"/api/v1/checklists/{archive_checklist.id}/checkpoints/{checkpoint.id}"
    )

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_DRAFT
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_DRAFT


def test_delete_shared_checkpoint(client, sync_get_checkpoints_on_checklist):
    # Arrange
    checkpoint = CheckpointFactory()
    checklist_1 = ChecklistFactory(state=ChecklistState.DRAFT, checkpoints=[checkpoint])
    checklist_2 = ChecklistFactory(state=ChecklistState.DRAFT, checkpoints=[checkpoint])

    # Act
    response = client.delete(
        f"/api/v1/checklists/{checklist_1.id}/checkpoints/{checkpoint.id}"
    )

    # Assert
    assert response.status_code == status.HTTP_204_NO_CONTENT

    checkpoints_checklist_1 = sync_get_checkpoints_on_checklist(checklist_1.id)
    assert len(checkpoints_checklist_1) == 0

    checkpoints_checklist_2 = sync_get_checkpoints_on_checklist(checklist_2.id)
    assert len(checkpoints_checklist_2) == 1
    assert checkpoints_checklist_2[0].id == checkpoint.id


def test_change_project_gate_on_activate_checklist_draft(
    client, sync_get_project_checklist, get_project_by_id
):
    # Arrange
    first_checkpoint, second_checkpoint = CheckpointFactory.create_batch(size=2)
    checklist_draft = ChecklistFactory(
        state=ChecklistState.DRAFT,
        gate=ProjectGate.THREE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )
    project = ProjectFactory(
        gate=ProjectGate.THREE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )

    # Act
    client.post(f"/api/v1/checklists/{checklist_draft.id}/activate")

    # Assert
    project_checklist = sync_get_project_checklist(project.id, checklist_draft.id)
    assert project_checklist.completed_at is not None

    project = get_project_by_id(project.id)
    assert project.gate == ProjectGate.FOUR


def test_change_project_gate_on_test_activate_archive_checklist(
    client, sync_get_project_checklist, get_project_by_id
):
    # Arrange
    first_checkpoint, second_checkpoint = CheckpointFactory.create_batch(size=2)
    archive_checklist = ChecklistFactory(
        state=ChecklistState.ARCHIVE,
        gate=ProjectGate.THREE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )
    project = ProjectFactory(
        gate=ProjectGate.THREE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )

    # Act
    client.post(f"/api/v1/checklists/{archive_checklist.id}/activate")

    # Assert
    project_checklist = sync_get_project_checklist(project.id, archive_checklist.id)
    assert project_checklist.completed_at is not None

    project = get_project_by_id(project.id)
    assert project.gate == ProjectGate.FOUR
