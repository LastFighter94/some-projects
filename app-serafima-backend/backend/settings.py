import pathlib

from pydantic import PostgresDsn
from pydantic_settings import BaseSettings
from pydantic_settings import SettingsConfigDict

settings_path = pathlib.Path(__file__).parent.resolve()


class MDMConfig(BaseSettings):
    DB_HOST: str
    DB_PORT: int
    DB_NAME: str
    DB_USER: str
    DB_PASSWORD: str


class ODSConfig(BaseSettings):
    DB_HOST: str
    DB_PORT: int
    DB_NAME: str
    DB_USER: str
    DB_PASSWORD: str


class PneumaticConfig(BaseSettings):
    API_KEY: str | None = None
    BASE_URL: str | None = None
    TEMPLATE_ID: str | None = None


class ConfluenceConfig(BaseSettings):
    USERNAME: str | None = None
    PASSWORD: str | None = None


class PulsarConfig(BaseSettings):
    HOST: str | None = None
    INCOME_TOPIC: str | None = None
    OUTCOME_TOPIC: str | None = None


class BlitzAuthConfig(BaseSettings):
    # Флаг для возможности работы текущего функционала без авторизации
    IS_ENABLED: bool = False
    SECURITY_URL: str | None = None
    SECURITY_SCHEME: str | None = None
    SECURITY_ALGORITHM: str | None = None
    SECURITY_PUBLIC_KEY_TIMEOUT: int | None = None


class TelegramBotConfig(BaseSettings):
    CHAT_ID: str | None = None
    BOT_USERNAME: str | None = None
    THREADS_MAP: dict | None = None


class CamundaConfig(BaseSettings):
    LOGIN: str | None = None
    PASSWORD: str | None = None
    API_URL: str | None = None
    NEXTCLOUD_URL: str | None = None


class Config(BaseSettings):
    MDM: MDMConfig
    ODS: ODSConfig
    AUTH: BlitzAuthConfig
    PNEUMATIC: PneumaticConfig | None = None
    CONFLUENCE: ConfluenceConfig | None = None
    PULSAR: PulsarConfig | None = None
    TELEGRAM: TelegramBotConfig | None = None
    CAMUNDA: CamundaConfig | None = None

    POSTGRES_HOST: str
    POSTGRES_PORT: int
    POSTGRES_DB: str
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str

    DF_EXTERNAL_SERVICE_URL: str = "http://dl-data.dl.irkutskoil.ru/serafima/df"
    MENU_EXTERNAL_SERVICE_URL: str = (
        "http://dl-dics.dl.irkutskoil.ru/api/v1/serafima/hierachy_objects"
    )
    CALENDAR_EXTERNAL_SERVICE_URL: str = (
        "http://dl-data.dl.irkutskoil.ru/serafima/calendar"
    )

    ROOT_DIR: str = str(settings_path)
    UPLOAD_DIRECTORY: str = "/uploads"

    UN_PASSPORTS_UPLOAD_DIRECTORY: str | None = None
    CHECKPOINT_FILES_UPLOAD_DIRECTORY: str | None = None
    MESSAGES_FILES_UPLOAD_DIRECTORY: str | None = None
    PROJECT_PERCENT_FILES_UPLOAD_DIRECTORY: str | None = None
    CAPEX_FILES_UPLOAD_DIRECTORY: str | None = None
    CAMUNDA_FILES_UPLOAD_DIRECTORY: str | None = None

    EXCEL_TEMPLATES_FOLDER: str = f"{settings_path}/shared/files/templates"
    EXCEL_REPORT_FOLDER: str = f"{settings_path}/shared/files"
    DF_EXCEL_REPORT_FOLDER: str = f"{UPLOAD_DIRECTORY}/df_reports"
    NEXTCLOUD_DF_EXCEL_REPORT_FOLDER: str | None = None

    TEST_DATABASE_DSN: PostgresDsn | None = None
    TEST_MDM_DATABASE_DSN: PostgresDsn | None = None

    SYNC_TEST_DATABASE_DSN: PostgresDsn | None = None
    SYNC_TEST_MDM_DATABASE_DSN: PostgresDsn | None = None

    model_config = SettingsConfigDict(
        env_nested_delimiter="__",
        env_file=".env",
        env_file_encoding="utf-8",
        extra="allow",
    )

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.UN_PASSPORTS_UPLOAD_DIRECTORY = f"{self.UPLOAD_DIRECTORY}/un_passports"
        self.CHECKPOINT_FILES_UPLOAD_DIRECTORY = f"{self.UPLOAD_DIRECTORY}/checkpoints"
        self.MESSAGES_FILES_UPLOAD_DIRECTORY = f"{self.UPLOAD_DIRECTORY}/messages"
        self.PROJECT_PERCENT_FILES_UPLOAD_DIRECTORY = (
            f"{self.UPLOAD_DIRECTORY}/project_percent"
        )
        self.CAPEX_FILES_UPLOAD_DIRECTORY = f"{self.UPLOAD_DIRECTORY}/capex"
        self.CAMUNDA_FILES_UPLOAD_DIRECTORY = f"{self.UPLOAD_DIRECTORY}/camunda"
        self.NEXTCLOUD_DF_EXCEL_REPORT_FOLDER: str = (
            f"{self.CAMUNDA.NEXTCLOUD_URL}/Test/reports"
        )


config = Config()
