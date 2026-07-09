import uuid

import jwt
from factories import UserFactory

from services.auth_tokens import process_access_token


def test_update_existing_user_from_token(uow_manager, get_user_by_work_email):
    # Arrange
    user_data = {
        "sub": None,
        "login": "Petrov_PP",
        "work_email": "petrov_pp@irkutskoil.ru",
        "email": "petrov@mail.ru",
        "first_name": "Петр",
        "last_name": "Петров",
        "patronymic": "Петрович",
    }

    # Создание пользователя без уникального идентификатора сервиса авторизации
    user = UserFactory(**user_data)

    # Создание токена доступа с уникальным идентификатором сервиса авторизации
    user_sub = uuid.uuid4()
    user_data["sub"] = str(user_sub)
    user_access_token = jwt.encode(user_data, "test_secret_key", algorithm="HS256")

    # Act
    process_access_token(
        access_token=user_access_token,
        public_key="test_secret_key",
        uow_manager=uow_manager,
        algorithm="HS256",
    )

    # Assert
    user_from_db = get_user_by_work_email(user_data["work_email"])

    # В БД должна быть обновлена запись пользователя
    assert user_from_db.id == user.id
    assert str(user_from_db.sub) == str(user_sub)
