from functools import partial
from typing import Generator
from unittest.mock import MagicMock

import db_session
import pytest
from fastapi.testclient import TestClient
from httpx import Client
from sqlalchemy import text
from sqlalchemy.orm import Session

from api.v1.depends import get_current_user
from api.v1.depends import get_sync_unit_of_work_manager
from database import Base
from database import mdm_metadata_obj
from database import ods_metadata_obj
from database import sync_mdm_test_engine
from database import sync_test_engine
from database.session import get_sync_mdm_session
from database.session import get_sync_ods_session
from database.session import get_sync_session
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from main import app
from schemas.users.user import AuthUser


pytest_plugins = [
    "fixtures.checklists",
    "fixtures.checkpoints",
    "fixtures.files",
    "fixtures.projects",
    "fixtures.un_passports",
    "fixtures.users",
    "fixtures.config",
    "fixtures.operations",
    "fixtures.messages",
    "fixtures.permissions",
    "fixtures.roles",
    "fixtures.gantt_tree",
    "fixtures.storages",
    "fixtures.investment_projects",
    "fixtures.positions",
    "fixtures.oil_production",
    "fixtures.notifications",
]


db_session.Session.configure(bind=sync_test_engine)

db_session.MDMSession.configure(bind=sync_mdm_test_engine)


@pytest.fixture
def session():
    session = db_session.Session()

    try:
        yield session
    finally:
        session.rollback()
        db_session.Session.remove()


@pytest.fixture
def mdm_session():
    session = db_session.MDMSession()

    try:
        yield session
    finally:
        session.rollback()
        db_session.MDMSession.remove()


def _get_test_unit_of_work_manager(session: Session):
    uow = SyncUnitOfWork(session)

    # Для реализации изоляции тестов использующих БД, метод commit является mock`ом.
    # commit, rollback сессии в UnitOfWork и UnitOfWorkManager протестирован отдельно
    uow.commit = MagicMock()
    return SyncUnitOfWorkManager(uow)


_test_user_data = AuthUser(
    sub="e2562962-3665-4feb-ad2d-a7a37c74d1a1",
    login="IvanovPP",
    work_email="IvanovPP@irkutskoil.ru",
    email="ivanov@mail.ru",
    first_name="Иван",
    last_name="Иванович",
    patronymic="Иванов",
)


@pytest.fixture
def test_user_data() -> AuthUser:
    return _test_user_data


def _get_test_current_user() -> AuthUser:
    return _test_user_data


@pytest.fixture
def client(session, mdm_session) -> Generator[Client, None, None]:
    app.dependency_overrides[get_sync_unit_of_work_manager] = partial(
        _get_test_unit_of_work_manager, session
    )
    app.dependency_overrides[get_sync_session] = lambda: session
    app.dependency_overrides[get_sync_ods_session] = lambda: mdm_session
    app.dependency_overrides[get_sync_mdm_session] = lambda: mdm_session
    app.dependency_overrides[get_current_user] = _get_test_current_user

    with TestClient(app) as client:
        yield client


@pytest.fixture(autouse=True, scope="session")
def sync_prepare_database():
    with sync_test_engine.begin() as conn:
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS temp"))
    with sync_test_engine.begin() as conn:
        Base.metadata.create_all(conn)
    yield
    with sync_test_engine.begin() as conn:
        conn.execute(text("DROP SCHEMA IF EXISTS temp CASCADE"))
    with sync_test_engine.begin() as conn:
        Base.metadata.drop_all(conn)


@pytest.fixture(autouse=True, scope="session")
def sync_prepare_mdm_database():
    with sync_mdm_test_engine.begin() as conn:
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS mdm"))
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS df"))
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS temp"))
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS serafima"))
        conn.execute(text("CREATE SCHEMA IF NOT EXISTS ipr"))
    with sync_mdm_test_engine.begin() as conn:
        mdm_metadata_obj.create_all(conn)
        ods_metadata_obj.create_all(conn)
    yield
    with sync_mdm_test_engine.begin() as conn:
        mdm_metadata_obj.drop_all(conn)
        ods_metadata_obj.drop_all(conn)
        conn.execute(text("DROP SCHEMA IF EXISTS mdm"))
        conn.execute(text("DROP SCHEMA IF EXISTS df"))
        conn.execute(text("DROP SCHEMA IF EXISTS temp"))
        conn.execute(text("DROP SCHEMA IF EXISTS serafima"))
        conn.execute(text("DROP SCHEMA IF EXISTS ipr"))


@pytest.fixture
def unit_of_work(session):
    uow = SyncUnitOfWork(session)
    uow.commit = MagicMock()
    return uow


@pytest.fixture
def uow_manager(unit_of_work):
    return SyncUnitOfWorkManager(unit_of_work)
