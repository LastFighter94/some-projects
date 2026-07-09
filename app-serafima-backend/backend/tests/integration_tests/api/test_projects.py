import os

import pytest
from factories import ChecklistFactory
from factories import CheckpointFactory
from factories import ProjectFactory
from fastapi import status

from enums.checklist_state import ChecklistState
from enums.project_gate import ProjectGate
from exceptions.errors import ErrorCodes
from exceptions.errors import ErrorMessages


pytestmark = pytest.mark.truncate


def test_close_checkpoint_with_close_checklist(
    client, sync_get_project_checklist, get_project_by_id, create_test_user
):
    # Arrange
    create_test_user()
    first_checkpoint, second_checkpoint = CheckpointFactory.create_batch(size=2)
    checklist = ChecklistFactory(
        gate=ProjectGate.TWO,
        state=ChecklistState.ACTIVE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )
    project = ProjectFactory(gate=ProjectGate.TWO, checkpoints=[first_checkpoint])

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{second_checkpoint.id}/upload",
        files={"file": ("test.pdf", b"PDF content")},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    project_checklist = sync_get_project_checklist(project.id, checklist.id)
    assert project_checklist.completed_at is not None

    project = get_project_by_id(project.id)
    assert project.gate == ProjectGate.THREE


def test_close_checkpoint_without_close_checklist(
    client, sync_get_project_checklist, get_project_by_id, create_test_user
):
    # Arrange
    create_test_user()
    first_checkpoint, second_checkpoint = CheckpointFactory.create_batch(size=2)
    checklist = ChecklistFactory(
        gate=ProjectGate.TWO,
        state=ChecklistState.ACTIVE,
        checkpoints=[first_checkpoint, second_checkpoint],
    )
    project = ProjectFactory(gate=ProjectGate.TWO)

    # Act
    client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{first_checkpoint.id}/upload",
        files={"file": ("test.pdf", b"PDF content")},
    )

    # Assert
    project_checklist = sync_get_project_checklist(project.id, checklist.id)
    assert project_checklist is None

    project = get_project_by_id(project.id)
    assert project.gate == ProjectGate.TWO


@pytest.mark.usefixtures("mock_upload_checkpoints_directory")
@pytest.mark.parametrize(
    "file_content, filename",
    [
        (b"Excel content", "test.xlsx"),
        (b"Excel content", "test.xls"),
        (b"Word content", "test.docx"),
        (b"Word content", "test.doc"),
        (b"PDF content", "test.pdf"),
        (b"Zip content", "test.zip"),
    ],
)
def test_close_checkpoint_with_file_upload(
    client, sync_get_project_checkpoint, create_test_user, file_content, filename
):
    # Arrange
    create_test_user()
    project = ProjectFactory(gate=ProjectGate.FIVE)
    checkpoint = CheckpointFactory()
    ChecklistFactory(
        state=ChecklistState.ACTIVE,
        gate=project.gate,
        checkpoints=[checkpoint],
    )

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{checkpoint.id}/upload",
        files={"file": (filename, file_content)},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    project_checkpoint = sync_get_project_checkpoint(project.id, checkpoint.id)
    assert project_checkpoint is not None
    assert project_checkpoint.completed_at is not None
    assert project_checkpoint.file_name == filename
    assert project_checkpoint.completed_by_user_id is not None

    file_path = project_checkpoint.file_path
    assert os.path.exists(file_path)
    with open(file_path, "rb") as f:
        assert f.read() == file_content

    content = response.json()
    assert project_checkpoint.project_id == content["project_id"]
    assert project_checkpoint.checkpoint_id == content["checkpoint_id"]
    assert project_checkpoint.completed_by_user_id == content["completed_by_user_id"]
    assert project_checkpoint.file_name == content["file_name"]


def test_close_checkpoint_with_checklist_not_exists(client, create_test_user):
    # Arrange
    create_test_user()
    project = ProjectFactory(gate=ProjectGate.FIVE)
    checkpoint = CheckpointFactory()

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{checkpoint.id}/upload",
        files={"file": ("test.xlsx", b"Excel content")},
    )

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKLIST_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKLIST_NOT_FOUND


def test_duplicate_file_upload(client):
    # Arrange
    checkpoint = CheckpointFactory()
    project = ProjectFactory(gate=ProjectGate.FIVE, checkpoints=[checkpoint])
    ChecklistFactory(
        state=ChecklistState.ACTIVE, gate=project.gate, checkpoints=[checkpoint]
    )

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{checkpoint.id}/upload",
        files={"file": ("test.pdf", b"PDF content")},
    )

    # Assert
    assert response.status_code == status.HTTP_409_CONFLICT
    content = response.json()
    assert content["error_code"] == ErrorCodes.FILE_ALREADY_UPLOADED
    assert content["detail"] == ErrorMessages.FILE_ALREADY_UPLOADED


def test_invalid_file_format_upload(client):
    # Загрузка файла с недопустимым форматом
    invalid_file_content = b"Invalid file content"
    invalid_filename = "invalid_file.txt"

    project = ProjectFactory(gate=ProjectGate.FOUR)
    checkpoint = CheckpointFactory()

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{checkpoint.id}/upload",
        files={"file": (invalid_filename, invalid_file_content)},
    )

    # Assert
    assert response.status_code == status.HTTP_400_BAD_REQUEST
    content = response.json()
    assert content["error_code"] == ErrorCodes.INVALID_FILE_TYPE
    assert content["detail"] == ErrorMessages.INVALID_FILE_TYPE


def test_project_not_found(client):
    # Arrange
    checkpoint = CheckpointFactory()
    non_existent_project_id = 9999

    # Act
    response = client.post(
        f"/api/v1/projects/{non_existent_project_id}/checkpoints/{checkpoint.id}/upload",
        files={"file": ("test.pdf", b"File content")},
    )

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.PROJECT_NOT_FOUND
    assert content["detail"] == ErrorMessages.PROJECT_NOT_FOUND


def test_checkpoint_not_found(client):
    # Arrange
    project = ProjectFactory(gate=ProjectGate.FOUR)
    non_existent_checkpoint_id = 9999

    # Act
    response = client.post(
        f"/api/v1/projects/{project.id}/checkpoints/{non_existent_checkpoint_id}/upload",
        files={"file": ("test.pdf", b"File content")},
    )

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND
    content = response.json()
    assert content["error_code"] == ErrorCodes.CHECKPOINT_NOT_FOUND
    assert content["detail"] == ErrorMessages.CHECKPOINT_NOT_FOUND
