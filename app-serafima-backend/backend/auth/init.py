from pathlib import Path

import yaml
from sqlalchemy import delete
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import SyncSessionFactory
from models.users_access.permissions import PermissionModel


def init_permissions():
    initial_permissions = _load_permissions_from_yaml()

    with SyncSessionFactory() as session:
        existing_permissions = _get_all_permissions_in_db(session)

        codenames_to_delete = _get_permissions_to_delete(
            existing_permissions, initial_permissions
        )
        _delete_permissions(session, codenames_to_delete)

        existing_permissions = _get_all_permissions_in_db(session)
        _update_or_add_permissions(session, initial_permissions, existing_permissions)

        session.commit()


def _load_permissions_from_yaml() -> list[dict]:
    filepath = Path(__file__).parent / "permissions.yaml"
    with filepath.open("r") as file:
        data = yaml.safe_load(file)
        return data.get("permissions", [])


def _get_all_permissions_in_db(session: Session) -> dict[str, PermissionModel]:
    stmt_all = select(PermissionModel)
    return {perm.codename: perm for perm in session.execute(stmt_all).scalars()}


def _get_permissions_to_delete(
    existing_permissions: dict[str, PermissionModel], initial_permissions: list[dict]
) -> set[str]:
    initial_codenames = {p["codename"] for p in initial_permissions}
    codenames_in_db = set(existing_permissions.keys())
    return codenames_in_db - initial_codenames


def _delete_permissions(session: Session, codenames_to_delete: set[str]) -> None:
    if codenames_to_delete:
        delete_stmt = delete(PermissionModel).where(
            PermissionModel.codename.in_(codenames_to_delete)
        )
        session.execute(delete_stmt)


def _update_or_add_permissions(
    session,
    initial_permissions: list[dict],
    existing_permissions: dict[str, PermissionModel],
) -> None:
    for perm_data in initial_permissions:
        codename = perm_data["codename"]
        existing_perm = existing_permissions.get(codename)

        if existing_perm:
            if existing_perm.name != perm_data["name"]:
                existing_perm.name = perm_data["name"]
        else:
            new_permission = PermissionModel(**perm_data)
            session.add(new_permission)
