import asyncio
import json
import uuid
from typing import Annotated

from fastapi import Depends
from fastapi import HTTPException
from fastapi import Request
from fastapi import status
from sqlalchemy import text
from sqlalchemy.orm import Session

from api.v1.depends import get_current_user
from api.v1.depends import SyncSessionDep
from schemas.users.user import AuthUser


def get_investment_project_id(request: Request) -> str:
    query_investment_project_id = request.query_params.get("investment_project_id")
    path_investment_project_id = request.path_params.get("investment_project_id")
    body_investment_project_id = None

    if request.method in ["POST", "PUT", "PATCH"]:
        try:
            body_bytes = asyncio.run(request.body())
            body = json.loads(body_bytes.decode("utf-8"))
        except (RuntimeError, json.JSONDecodeError):
            body = None

        body_investment_project_id = body.get("investment_project_id") if body else None

    investment_project_id = (
        query_investment_project_id
        or path_investment_project_id
        or body_investment_project_id
    )

    if investment_project_id is None:
        raise HTTPException(status_code=400, detail="investment_project_id is required")

    return investment_project_id


class CheckPermissions:
    def __init__(self, codename: str):
        if not codename:
            raise ValueError("Codename must be provided.")
        self.codename = codename

    def __call__(
        self,
        session: SyncSessionDep,
        user: Annotated[AuthUser, Depends(get_current_user)],
        investment_project_id: Annotated[int, Depends(get_investment_project_id)],
    ):
        if not self.has_permission(
            session=session,
            user_sub=user.sub,
            codename=self.codename,
            investment_project_id=investment_project_id,
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Permission denied.",
            )

    def has_permission(
        self,
        session: Session,
        user_sub: str | uuid.UUID,
        codename: str,
        investment_project_id: int,
    ) -> bool:
        sql = text(
            """
            SELECT EXISTS (
                SELECT 1
                FROM serafima.users AS u
                JOIN serafima.users_roles AS ur
                    ON u.id = ur.user_id
                    AND ur.investment_project_id = :investment_project_id
                JOIN serafima.roles AS r ON ur.role_id = r.id
                JOIN serafima.roles_permissions AS rp ON r.id = rp.role_id
                JOIN serafima.permissions AS p ON rp.permission_id = p.id
                WHERE u.sub = :user_sub
                AND p.codename = :codename
                AND rp.is_active = TRUE
            )
            """
        )

        params = {
            "user_sub": user_sub.hex,
            "codename": codename,
            "investment_project_id": investment_project_id,
        }

        result = session.execute(sql, params).scalar()
        return result
