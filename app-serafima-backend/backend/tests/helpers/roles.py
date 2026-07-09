from models.users_access.permissions import PermissionModel
from models.users_access.roles import RoleModel


def check_role_attributes(role_fact: dict, role: RoleModel):
    assert role_fact["id"] == role.id
    assert role_fact["name"] == role.name
    assert role_fact["description"] == role.description
    assert role_fact["created_at"] == role.created_at.isoformat()
    assert role_fact["updated_at"] == role.updated_at.isoformat()


def check_role_permission_attributes(permission_fact, permission: PermissionModel):
    assert permission_fact["id"] == permission.id
    assert permission_fact["name"] == permission.name
    assert permission_fact["is_active"] is True
    assert permission_fact["created_at"] == permission.created_at.isoformat()
