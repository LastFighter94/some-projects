from typing import Annotated
from typing import Optional

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session

from clients.auth_service import AuthServiceClient
from database.session import get_sync_mdm_session
from database.session import get_sync_ods_session
from database.session import get_sync_session
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import AuthorizationError
from schemas.users.user import AuthUser
from services.auth_tokens import process_access_token
from services.confluence_memo import ConfluenceClient


get_bearer_token = HTTPBearer(auto_error=False)


def get_sync_unit_of_work(session: Annotated[Session, Depends(get_sync_session)]):
    return SyncUnitOfWork(session)


def get_sync_unit_of_work_manager(
    unit_of_work: Annotated[SyncUnitOfWork, Depends(get_sync_unit_of_work)],
):
    return SyncUnitOfWorkManager(unit_of_work)


def get_confluence_client():
    return ConfluenceClient()


SyncSessionDep = Annotated[Session, Depends(get_sync_session)]
SyncUnitOfWorkDep = Annotated[SyncUnitOfWork, Depends(get_sync_unit_of_work)]
SyncUnitOfWorkManagerDep = Annotated[
    SyncUnitOfWorkManager, Depends(get_sync_unit_of_work_manager)
]
SyncODSSessionDep = Annotated[Session, Depends(get_sync_ods_session)]
SyncMDMSessionDep = Annotated[Session, Depends(get_sync_mdm_session)]
ConfluenceClientDep = Annotated[ConfluenceClient, Depends(get_confluence_client)]


def get_current_user(
    uow_manager: SyncUnitOfWorkManagerDep,
    auth: Optional[HTTPAuthorizationCredentials] = Depends(get_bearer_token),
) -> AuthUser:
    if auth is None or auth.scheme != "Bearer":
        raise AuthorizationError("Должна использоваться схема аутентификации 'Bearer'")

    access_token = auth.credentials

    with AuthServiceClient() as client:
        public_key = client.get_auth_server_public_key()

    return process_access_token(
        access_token=access_token,
        public_key=public_key,
        uow_manager=uow_manager,
    )
