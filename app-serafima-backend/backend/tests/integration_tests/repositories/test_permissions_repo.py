import pytest
from factories import PermissionFactory
from factories import RoleFactory
from factories import RolePermissionFactory

from repositories.permissions import PermissionsRepository
from repositories.permissions import SetPermissionForRoleDTO


pytestmark = pytest.mark.truncate


def test_check_permissions_exist_all_exist(session):
    # Arrange
    permissions = PermissionFactory.create_batch(size=3)
    repository = PermissionsRepository(session)
    session.flush()

    # Act
    result = repository.check_permissions_exist(
        permission_ids=[x.id for x in permissions]
    )

    # Assert
    assert result is True


def test_check_permissions_exist_empty_list(session):
    # Arrange
    repository = PermissionsRepository(session)

    # Act
    result = repository.check_permissions_exist(permission_ids=[])

    # Assert
    assert result is True


def test_check_permissions_exist_some_missing(session):
    # Arrange
    permissions = PermissionFactory.create_batch(size=2)
    repository = PermissionsRepository(session)

    non_existent_id = max(x.id for x in permissions) + 1
    permission_ids = [x.id for x in permissions] + [non_existent_id]

    # Act
    result = repository.check_permissions_exist(permission_ids=permission_ids)

    # Assert
    assert result is False


def test_set_permissions_for_role_inserts_permissions(session, fetch_role_permissions):
    # Arrange
    role = RoleFactory()
    permissions = PermissionFactory.create_batch(size=2)
    repository = PermissionsRepository(session)
    new_permissions = [
        SetPermissionForRoleDTO(permission_id=perm.id, is_active=True)
        for perm in permissions
    ]
    session.flush()

    # Act
    repository.sync_role_permissions(role.id, new_permissions)

    # Assert
    role_permissions_from_db = fetch_role_permissions(role.id)

    assert len(role_permissions_from_db) == len(new_permissions)

    assert all(rp["role_id"] == role.id for rp in role_permissions_from_db)

    fact_permissions = {
        rp["permission_id"]: rp["is_active"] for rp in role_permissions_from_db
    }
    expected_permissions = {
        perm.permission_id: perm.is_active for perm in new_permissions
    }
    assert fact_permissions == expected_permissions


def test_set_permissions_for_role_updates_existing_permissions(
    session, fetch_role_permissions
):
    # Arrange
    role = RoleFactory()
    permissions = PermissionFactory.create_batch(size=2)
    RolePermissionFactory.create(role=role, permission=permissions[0], is_active=True)
    RolePermissionFactory.create(role=role, permission=permissions[1], is_active=False)

    repository = PermissionsRepository(session)
    updated_permissions = [
        SetPermissionForRoleDTO(permission_id=permissions[0].id, is_active=False),
        SetPermissionForRoleDTO(permission_id=permissions[1].id, is_active=True),
    ]
    session.flush()

    # Act
    repository.sync_role_permissions(role.id, updated_permissions)

    # Assert
    role_permissions_from_db = fetch_role_permissions(role.id)

    assert len(role_permissions_from_db) == len(updated_permissions)

    fact_permissions = {
        rp["permission_id"]: rp["is_active"] for rp in role_permissions_from_db
    }
    expected_permissions = {
        perm.permission_id: perm.is_active for perm in updated_permissions
    }
    assert fact_permissions == expected_permissions


def test_set_permissions_for_role_removes_old_permissions(
    session, fetch_role_permissions
):
    # Arrange
    role = RoleFactory()
    permissions = PermissionFactory.create_batch(size=3)
    for perm in permissions:
        RolePermissionFactory.create(role=role, permission=perm, is_active=True)

    repository = PermissionsRepository(session)
    updated_permissions = [
        SetPermissionForRoleDTO(permission_id=permissions[0].id, is_active=False),
        SetPermissionForRoleDTO(permission_id=permissions[1].id, is_active=True),
    ]
    session.flush()

    # Act
    repository.sync_role_permissions(role.id, updated_permissions)

    # Assert
    role_permissions_from_db = fetch_role_permissions(role.id)

    assert len(role_permissions_from_db) == len(updated_permissions)

    fact_permission_ids = {rp["permission_id"] for rp in role_permissions_from_db}
    expected_ids = {perm.permission_id for perm in updated_permissions}
    assert fact_permission_ids == expected_ids


def test_set_empty_permissions_list_for_role(session, fetch_role_permissions):
    # Arrange
    role = RoleFactory()
    repository = PermissionsRepository(session)
    updated_permissions = []

    # Act
    repository.sync_role_permissions(role.id, updated_permissions)
    session.flush()

    # Assert
    role_permissions_from_db = fetch_role_permissions(role.id)

    assert len(role_permissions_from_db) == len(updated_permissions)


def test_get_by_roles_with_active_and_inactive_permissions(session):
    # Arrange
    # Создаем первую роль с одним активным разрешением
    first_role_permissions = PermissionFactory.create_batch(size=1)
    first_role = RoleFactory()
    RolePermissionFactory(
        role=first_role, permission=first_role_permissions[0], is_active=True
    )

    # Создаем вторую роль с одним активным и одним неактивным разрешением
    second_role_permissions = PermissionFactory.create_batch(size=2)
    second_role = RoleFactory()
    RolePermissionFactory(
        role=second_role, permission=second_role_permissions[0], is_active=True
    )
    RolePermissionFactory(
        role=second_role, permission=second_role_permissions[1], is_active=False
    )

    repository = PermissionsRepository(session)
    session.flush()

    # Act
    result = repository.get_by_roles([first_role.id, second_role.id])

    # Assert
    assert result.keys() == set([first_role.id, second_role.id])

    expected_first_role_permissions = [
        {
            "id": first_role_permissions[0].id,
            "name": first_role_permissions[0].name,
            "is_active": True,
            "created_at": first_role_permissions[0].created_at,
        }
    ]
    result_first_role_permissions = [result[first_role.id][0].model_dump()]
    assert result_first_role_permissions == expected_first_role_permissions

    expected_second_role_permissions = [
        {
            "id": second_role_permissions[0].id,
            "name": second_role_permissions[0].name,
            "is_active": True,
            "created_at": second_role_permissions[0].created_at,
        },
        {
            "id": second_role_permissions[1].id,
            "name": second_role_permissions[1].name,
            "is_active": False,
            "created_at": second_role_permissions[1].created_at,
        },
    ]
    result_second_role_permissions = [
        permission.model_dump() for permission in result[second_role.id]
    ]
    assert result_second_role_permissions == expected_second_role_permissions
