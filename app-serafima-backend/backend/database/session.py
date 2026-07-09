from database import SyncMDMSessionFactory
from database import SyncODSSessionFactory
from database import SyncSessionFactory


def get_sync_session():
    session = SyncSessionFactory()

    try:
        yield session
    except Exception as exc:
        session.rollback()
        raise exc
    finally:
        session.close()


def get_sync_mdm_session():
    mdm_session = SyncMDMSessionFactory()

    try:
        yield mdm_session
    finally:
        mdm_session.close()


def get_sync_ods_session():
    ods_session = SyncODSSessionFactory()

    try:
        yield ods_session
    finally:
        ods_session.close()
