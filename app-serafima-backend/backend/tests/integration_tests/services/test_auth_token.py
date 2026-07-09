import uuid

import jwt
import pytest
from factories import UserFactory

from services.auth_tokens import process_access_token


pytestmark = pytest.mark.truncate


def test_process_access_token_creates_user(uow_manager, get_user_by_sub):
    # Arrange
    token_data = {
        "sub": str(uuid.uuid4()),
        "login": "test_user",
        "email": "test@example.com",
        "work_email": "test_user@work.com",
        "first_name": "Test",
        "last_name": "User",
        "patronymic": "Testovich",
    }
    public_key = "test_public_key"
    access_token = jwt.encode(token_data, key=public_key, algorithm="HS256")

    # Act
    auth_user = process_access_token(
        access_token=access_token,
        public_key=public_key,
        uow_manager=uow_manager,
        algorithm="HS256",
    )

    # Assert
    created_user = get_user_by_sub(uuid.UUID(token_data["sub"]))
    assert created_user.login == token_data["login"]
    assert created_user.email == token_data["email"]
    assert created_user.work_email == token_data["work_email"]
    assert created_user.first_name == token_data["first_name"]
    assert created_user.last_name == token_data["last_name"]
    assert created_user.patronymic == token_data["patronymic"]

    assert auth_user.sub == created_user.sub
    assert auth_user.login == created_user.login
    assert auth_user.email == created_user.email
    assert auth_user.work_email == created_user.work_email
    assert auth_user.first_name == created_user.first_name
    assert auth_user.last_name == created_user.last_name
    assert auth_user.patronymic == created_user.patronymic


def test_process_access_token_updates_user(uow_manager, get_user_by_sub):
    # Arrange
    existing_user = UserFactory(
        sub=str(uuid.uuid4()),
        login="existing_user",
        work_email="old_work@example.com",
    )
    token_data = {
        "sub": existing_user.sub,
        "login": "updated_user",
        "work_email": "new_work@example.com",
        "email": existing_user.email,
        "first_name": existing_user.first_name,
        "last_name": existing_user.last_name,
        "patronymic": existing_user.patronymic,
    }
    public_key = "test_public_key"
    access_token = jwt.encode(token_data, key=public_key, algorithm="HS256")

    # Act
    auth_user = process_access_token(
        access_token=access_token,
        public_key=public_key,
        uow_manager=uow_manager,
        algorithm="HS256",
    )

    # Assert
    updated_user = get_user_by_sub(existing_user.sub)
    assert updated_user.login == token_data["login"]
    assert updated_user.work_email == token_data["work_email"]
    assert updated_user.email == token_data["email"]
    assert updated_user.first_name == token_data["first_name"]
    assert updated_user.last_name == token_data["last_name"]
    assert updated_user.patronymic == token_data["patronymic"]

    assert str(auth_user.sub) == str(existing_user.sub)
    assert auth_user.login == token_data["login"]
    assert auth_user.work_email == token_data["work_email"]
    assert auth_user.email == token_data["email"]
    assert auth_user.first_name == token_data["first_name"]
    assert auth_user.last_name == token_data["last_name"]
    assert auth_user.patronymic == token_data["patronymic"]
