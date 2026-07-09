from dataclasses import dataclass
from enum import StrEnum
from uuid import UUID

from pydantic import BaseModel
from pydantic import Field
from pydantic import model_validator
from pydantic import ValidationError

from clients.auth_service import AuthServiceClient
from database.unit_of_work import SyncUnitOfWorkManager
from services.auth_tokens import process_access_token


class GrantTypes(StrEnum):
    CODE = "code"
    TOKEN = "token"


class TokenRequest(BaseModel):
    grant_type: GrantTypes
    code: str | None = None
    refresh_token: UUID | None = None

    @model_validator(mode="before")
    def check_required_fields(cls, values):
        grant_type = values.get("grant_type")
        code = values.get("code")
        refresh_token = values.get("refresh_token")

        if grant_type == GrantTypes.CODE and code is None:
            raise ValidationError(
                "Поле 'code' обязательно, когда 'grant_type' равен 'code'"
            )
        elif grant_type == GrantTypes.TOKEN and refresh_token is None:
            raise ValidationError(
                "Поле 'refresh_token' обязательно, когда 'grant_type' равен 'token'"
            )

        return values


class TokenResponse(BaseModel):
    access_token: str
    expires_in: int
    refresh_token: UUID
    token_type: str = Field(default="Bearer")


@dataclass
class GetAuthTokenUseCase:
    auth_client: AuthServiceClient
    token_request: TokenRequest
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> TokenResponse:
        with self.auth_client as auth_client:
            match self.token_request.grant_type:
                case GrantTypes.CODE:
                    auth_code = self.token_request.code
                    response = auth_client.get_tokens_by_auth_code(auth_code)
                case GrantTypes.TOKEN:
                    refresh_token = str(self.token_request.refresh_token)
                    response = auth_client.get_tokens_by_refresh_token(refresh_token)

            public_key = auth_client.get_auth_server_public_key()

        token_response = TokenResponse(**response)

        process_access_token(
            access_token=token_response.access_token,
            public_key=public_key,
            uow_manager=self.uow_manager,
        )

        return token_response
