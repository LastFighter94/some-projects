from sqlalchemy import create_engine
from sqlalchemy import MetaData
from sqlalchemy import NullPool
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

from settings import config


metadata_obj = MetaData()
Base = declarative_base(metadata=metadata_obj)

sync_postgres_dsn = "postgresql+psycopg2://{user}:{password}@{host}:{port}/{db}".format(
    user=config.POSTGRES_USER,
    password=config.POSTGRES_PASSWORD,
    host=config.POSTGRES_HOST,
    port=config.POSTGRES_PORT,
    db=config.POSTGRES_DB,
)

sync_engine = create_engine(sync_postgres_dsn)
SyncSessionFactory = sessionmaker(sync_engine, expire_on_commit=False)


mdm_metadata_obj = MetaData()
MDMBase = declarative_base(metadata=mdm_metadata_obj)

sync_mdm_postgres_dsn = (
    "postgresql+psycopg2://{user}:{password}@{host}:{port}/{db}".format(
        user=config.MDM.DB_USER,
        password=config.MDM.DB_PASSWORD,
        host=config.MDM.DB_HOST,
        port=config.MDM.DB_PORT,
        db=config.MDM.DB_NAME,
    )
)
sync_mdm_engine = create_engine(sync_mdm_postgres_dsn)
SyncMDMSessionFactory = sessionmaker(sync_mdm_engine, expire_on_commit=False)


sync_ods_postgres_dsn = (
    "postgresql+psycopg2://{user}:{password}@{host}:{port}/{db}".format(
        user=config.ODS.DB_USER,
        password=config.ODS.DB_PASSWORD,
        host=config.ODS.DB_HOST,
        port=config.ODS.DB_PORT,
        db=config.ODS.DB_NAME,
    )
)
sync_ods_engine = create_engine(sync_ods_postgres_dsn)
SyncODSSessionFactory = sessionmaker(sync_ods_engine, expire_on_commit=False)

ods_metadata_obj = MetaData()
ODSBase = declarative_base(metadata=ods_metadata_obj)


if config.SYNC_TEST_DATABASE_DSN is not None:
    sync_test_engine = create_engine(
        str(config.SYNC_TEST_DATABASE_DSN), poolclass=NullPool
    )
    sync_test_session_maker = sessionmaker(sync_test_engine, expire_on_commit=False)
else:
    sync_test_engine = sync_test_session_maker = None


if config.SYNC_TEST_MDM_DATABASE_DSN is not None:
    sync_mdm_test_engine = create_engine(
        url=str(config.SYNC_TEST_MDM_DATABASE_DSN), poolclass=NullPool
    )
    sync_mdm_test_session_maker = sessionmaker(
        sync_mdm_test_engine, expire_on_commit=False
    )
else:
    sync_mdm_test_engine = sync_mdm_test_session_maker = None
