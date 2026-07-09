from fastapi import APIRouter

from api.v1.depends import SyncUnitOfWorkManagerDep
from clients.auth_service import AuthServiceClient
from usecases.get_tokens import GetAuthTokenUseCase
from usecases.get_tokens import TokenRequest
from usecases.get_tokens import TokenResponse


router = APIRouter()


@router.post("/token/", response_model=TokenResponse)
def get_auth_token(
    body: TokenRequest,
    uow_manager: SyncUnitOfWorkManagerDep,
):
    get_auth_token_use_case = GetAuthTokenUseCase(
        token_request=body, auth_client=AuthServiceClient(), uow_manager=uow_manager
    )
    response_model = get_auth_token_use_case()
    return response_model
