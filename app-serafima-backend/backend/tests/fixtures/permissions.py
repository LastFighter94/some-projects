import pytest
from sqlalchemy import text


@pytest.fixture
def fetch_role_permissions(session):
    def inner(role_id):
        query = text(
            "SELECT * FROM serafima.roles_permissions WHERE role_id = :role_id"
        )
        result = session.execute(query, {"role_id": role_id}).mappings().fetchall()
        return [
            {
                "role_id": row["role_id"],
                "permission_id": row["permission_id"],
                "is_active": row["is_active"],
            }
            for row in result
        ]

    return inner
