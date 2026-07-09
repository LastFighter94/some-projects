import pytest
from factories import PermissionFactory
from factories import RoleFactory
from fastapi import status
from helpers.roles import check_role_attributes
from helpers.roles import check_role_permission_attributes

from exceptions.errors import ErrorMessages


pytestmark = pytest.mark.truncate


def test_get_all_roles(client):
    # Arrange
    permission = PermissionFactory()
    first_role = RoleFactory(permissions=[permission])
    second_role = RoleFactory()
    RoleFactory(is_deleted=True)

    # Act
    response = client.get("/api/v1/roles/")

    # Assert
    assert response.status_code == status.HTTP_200_OK

    roles_from_response = response.json()["roles"]
    # Роль с флагом is_deleted не должна приходить в ответе
    assert len(roles_from_response) == 2

    first_role_from_resp = roles_from_response[0]
    check_role_attributes(first_role_from_resp, first_role)
    assert len(first_role_from_resp["permissions"]) == 1
    check_role_permission_attributes(first_role_from_resp["permissions"][0], permission)

    second_role_from_resp = roles_from_response[1]
    check_role_attributes(second_role_from_resp, second_role)
    assert len(second_role_from_resp["permissions"]) == 0


def test_get_role_by_id(client):
    # Arrange
    permission = PermissionFactory()
    role = RoleFactory(permissions=[permission])

    # Act
    response = client.get(f"/api/v1/roles/{role.id}")

    # Assert
    assert response.status_code == status.HTTP_200_OK

    role_from_response = response.json()
    check_role_attributes(role_from_response, role)

    assert len(role_from_response["permissions"]) == 1
    check_role_permission_attributes(role_from_response["permissions"][0], permission)


def test_get_role_by_id_with_is_deleted_true(client):
    # Arrange
    role = RoleFactory(is_deleted=True)

    # Act
    response = client.get(f"/api/v1/roles/{role.id}")

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND


def test_create_role(client, get_role_by_id):
    # Arrange
    data_to_create = {
        "name": "Test role name",
        "description": "Test role description",
    }

    # Act
    response = client.post(
        "/api/v1/roles/",
        json=data_to_create,
        headers={"Content-Type": "application/json"},
    )

    # Assert
    assert response.status_code == status.HTTP_201_CREATED

    role_from_resp = response.json()
    assert role_from_resp["name"] == data_to_create["name"]
    assert role_from_resp["description"] == data_to_create["description"]

    role_from_db = get_role_by_id(role_from_resp["id"])
    assert role_from_db.name == data_to_create["name"]
    assert role_from_db.description == data_to_create["description"]


def test_update_role(client, get_role_by_id):
    # Arrange
    role = RoleFactory()
    data_to_update = {
        "name": "Test role name",
        "description": "Test role description",
    }

    # Act
    response = client.put(
        f"/api/v1/roles/{role.id}/",
        json=data_to_update,
        headers={"Content-Type": "application/json"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    role_from_resp = response.json()
    assert role_from_resp["name"] == data_to_update["name"]
    assert role_from_resp["description"] == data_to_update["description"]

    role_from_db = get_role_by_id(role.id)
    assert role_from_db.name == data_to_update["name"]
    assert role_from_db.description == data_to_update["description"]


def test_delete_role_by_id(client, get_role_by_id):
    # Arrange
    role = RoleFactory()

    # Act
    response = client.delete(f"/api/v1/roles/{role.id}/")

    # Assert
    assert response.status_code == status.HTTP_204_NO_CONTENT

    role_from_db = get_role_by_id(role.id)
    assert role_from_db.is_deleted is True


def test_set_permissions_for_role_success(client, fetch_role_permissions):
    # Arrange
    role = RoleFactory()
    permissions = PermissionFactory.create_batch(size=2)
    new_permissions = [{"id": perm.id, "is_active": True} for perm in permissions]

    # Act
    response = client.post(
        f"/api/v1/roles/{role.id}/permissions/", json={"permissions": new_permissions}
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    role_permissions_from_db = fetch_role_permissions(role.id)
    assert len(role_permissions_from_db) == len(new_permissions)

    fact_permissions = {
        rp["permission_id"]: rp["is_active"] for rp in role_permissions_from_db
    }
    expected_permissions = {perm["id"]: perm["is_active"] for perm in new_permissions}
    assert fact_permissions == expected_permissions


def test_set_permissions_for_role_invalid_role(client):
    # Arrange
    non_existent_role_id = 9999
    permission = PermissionFactory()
    new_permissions = [{"id": permission.id, "is_active": True}]

    # Act
    response = client.post(
        f"/api/v1/roles/{non_existent_role_id}/permissions/",
        json={"permissions": new_permissions},
    )

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND
    assert ErrorMessages.ROLE_NOT_FOUND == response.json()["detail"]


def test_set_permissions_for_role_invalid_permission(client):
    # Arrange
    role = RoleFactory()
    non_existent_permission_id = 9999
    new_permissions = [{"id": non_existent_permission_id, "is_active": True}]

    # Act
    response = client.post(
        f"/api/v1/roles/{role.id}/permissions/", json={"permissions": new_permissions}
    )

    # Assert
    assert response.status_code == status.HTTP_404_NOT_FOUND
    assert response.json()["detail"] == ErrorMessages.PERMISSION_NOT_FOUND
