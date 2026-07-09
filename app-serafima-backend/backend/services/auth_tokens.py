import uuid

import jwt
from cachetools import TTLCache
from loguru import logger
from pydantic import Field

from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import AuthorizationError
from models.users_access.users import UserModel
from schemas import ConfBaseModel


access_token_cache = TTLCache(maxsize=500, ttl=60 * 60)


class AuthUser(ConfBaseModel):
    sub: uuid.UUID = Field(default=None)
    login: str = Field(max_length=255, default=None)
    work_email: str = Field(max_length=255, default=None)
    email: str = Field(max_length=255, default=None)
    first_name: str = Field(max_length=50, default=None)
    last_name: str = Field(max_length=50, default=None)
    patronymic: str = Field(max_length=50, default=None)


def get_user_from_access_token(
    access_token: str, public_key: str, algorithm: str
) -> AuthUser:
    try:
        decoded_token = jwt.decode(access_token, key=public_key, algorithms=[algorithm])
    except jwt.exceptions.PyJWTError as err:
        logger.error(f"Error decoding token: {err}")
        raise AuthorizationError(err)

    user = AuthUser.model_validate(decoded_token, from_attributes=True)
    return user


def update_user_default_role_logic(
    uow: SyncUnitOfWork, user: UserModel | None, to_assign_role=None
):
    """Назначаем default-роль по-умолчанию на все инвест-проекты"""
    if not user:
        return
    if not to_assign_role and not (default_role := uow.roles.get_default_role()):
        return

    if to_assign_role:
        default_role = to_assign_role

    if default_role in user.roles:
        return

    inv_projects = uow.invest_projects.get_all()
    if not inv_projects:
        return

    for project in inv_projects:
        uow.users_projects.get_or_create(user.id, project.id)
        uow.users_roles.get_or_create(user.id, default_role.id, project.id)
        uow.users_history.add_project(user, project)

    uow.users_history.add_role(user, default_role)


def create_user_with_default_role_logic(uow: SyncUnitOfWork, auth_user: AuthUser):
    """
    1. При первой аутентификации создаем пользователя в локальной базе
    2. Назначаем default-роль по-умолчанию на все инвест-проекты
    """
    new_user = uow.users.create_from_token(auth_user)
    update_user_default_role_logic(uow, new_user)


def process_access_token(
    access_token: str,
    public_key: str,
    uow_manager: SyncUnitOfWorkManager,
    algorithm: str = "RS256",
) -> AuthUser:
    """
    Обрабатывает токен доступа:
    1. Декодирует токен.
    2. Проверяет кэш.
    3. Создает или обновляет пользователя в БД, если токен отсутствует в кэше.

    Args:
        access_token (str): Токен доступа.
        public_key (str): Публичный ключ для декодирования.
        uow_manager (SyncUnitOfWorkManager): Менеджер для работы с репозиториями.
        algorithm (str, optional): Алгоритм декодирования. По умолчанию "RS256".

    Returns:
        AuthUser: Объект пользователя, декодированный из токена.
    """

    auth_user = get_user_from_access_token(
        access_token=access_token,
        public_key=public_key,
        algorithm=algorithm,
    )
    logger.info(f"User information extracted from token: {auth_user.model_dump()}")

    auth_user.work_email = auth_user.work_email.lower()

    if access_token in access_token_cache:
        return auth_user

    with uow_manager as uow:
        user_from_db = uow.users.get_by_sub(auth_user.sub)

        if user_from_db is None:
            user_from_db = uow.users.get_by_work_email(auth_user.work_email)

        if user_from_db is not None:
            logger.info(
                f"User found in DB, updating user: {auth_user.sub} - {auth_user.work_email}"
            )
            uow.users.update_from_token(user_from_db.id, auth_user)
        else:
            logger.info(
                f"User not found in DB, creating new user: {auth_user.sub} - {auth_user.work_email}"
            )
            create_user_with_default_role_logic(uow, auth_user)

    access_token_cache[access_token] = True

    return auth_user
