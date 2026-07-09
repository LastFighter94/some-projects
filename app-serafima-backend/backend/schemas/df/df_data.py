import uuid as _uuid
from datetime import date
from datetime import datetime
from enum import StrEnum

from pydantic import computed_field
from pydantic import Field
from pydantic import field_serializer

from models.df.df_data import DFType
from schemas import ConfBaseModel


class COLOR_STATUS_TYPE(StrEnum):
    PLAN = ("plan",)
    COMPLETED = ("completed",)
    NOT_COMPLETED = ("not_completed",)
    FUCKUP = ("fuckup",)
    UNKNOW = ("unknown",)


class DFPlanDataCreate(ConfBaseModel):
    df_type: DFType
    deadline: date
    description: str | None
    source_department: str
    responsible_users: list[dict] | None


class DFPlanData(ConfBaseModel):
    df_type: DFType
    deadline: date = Field(exclude=True)
    description: str | None = Field(default=None, exclude=True)
    source_department: str | None = Field(default=None, exclude=True)
    responsible_users: list[dict] | None = Field(default=None, exclude=True)


class DFPlanCalendarData(ConfBaseModel):
    df_type: DFType
    deadline: date
    description: str | None
    source_department: str | None
    responsible_users: list[dict] | None

    @field_serializer("deadline")
    def serialize_deadline(self, deadline: date, _info):
        if deadline:
            return deadline.strftime("%d.%m.%Y")
        return None


class DFPlanDataResponse(DFPlanCalendarData):
    df_datas: list | None = Field(default=None, exclude=True)
    id: int

    @computed_field(return_type=str)
    @property
    def color_status(self):
        now_date = datetime.now().date()
        if not self.df_datas:
            if now_date < self.deadline:
                return COLOR_STATUS_TYPE.PLAN.value
            if self.deadline <= now_date:
                return COLOR_STATUS_TYPE.NOT_COMPLETED.value
        if self.df_datas:
            df = self.df_datas[0]
            deadline = self.deadline
            df_created_date = df.df_created.date() if df.df_created else None
            if df_created_date and deadline >= df_created_date:
                return COLOR_STATUS_TYPE.COMPLETED
            if df_created_date and deadline < df_created_date:
                return COLOR_STATUS_TYPE.FUCKUP
        return COLOR_STATUS_TYPE.UNKNOW.value


class DFDocumentData(ConfBaseModel):
    current_date: date
    description: str
    file_name: str | None
    responsible_users: list[dict] | None
    document_id: int | None
    document_status: int | None
    updated: date | None = None
    modify_fields: str | None = None


class DFDocumentCalendarData(ConfBaseModel):
    current_date: date
    description: str
    file_name: str | None
    responsible_users: list[dict] | None
    document_status: int | None = None

    @field_serializer("current_date")
    def serialize_current_date(self, current_date: date, _info):
        if current_date:
            return current_date.strftime("%d.%m.%Y")
        return None


class DFDocumentDataResponse(DFDocumentCalendarData):
    camunda_reports: list | None = Field(default=None, exclude=True)
    id: int

    @computed_field(return_type=str)
    @property
    def color_status(self):
        now_date = datetime.now().date()
        file_creation_date = None
        camunda_report = None
        if self.camunda_reports:
            camunda_report = self.camunda_reports[0]

        if camunda_report and camunda_report.file_creation_date:
            if isinstance(camunda_report.file_creation_date, str):
                file_creation_date = datetime.strptime(
                    camunda_report.file_creation_date,
                    "%Y-%m-%d",
                ).date()
            else:
                file_creation_date = camunda_report.file_creation_date.date()
        if not self.camunda_reports and now_date < self.current_date:
            return COLOR_STATUS_TYPE.PLAN.value
        if self.camunda_reports and not file_creation_date:
            return COLOR_STATUS_TYPE.NOT_COMPLETED.value
        if not self.camunda_reports and self.current_date < datetime.now().date():
            return COLOR_STATUS_TYPE.NOT_COMPLETED.value
        if camunda_report:
            current_date = (
                camunda_report.plan_document.current_date
                if camunda_report.plan_document
                else None
            )
            if (
                file_creation_date
                and current_date
                and current_date >= file_creation_date
            ):
                return COLOR_STATUS_TYPE.COMPLETED.value
            if (
                file_creation_date
                and current_date
                and current_date < file_creation_date
            ):
                return COLOR_STATUS_TYPE.FUCKUP.value
            if not file_creation_date:
                return COLOR_STATUS_TYPE.FUCKUP.value
        return COLOR_STATUS_TYPE.UNKNOW.value


class DFData(ConfBaseModel):
    """Структура для хранения общей информации о различных ДФ"""

    uuid: _uuid.UUID = Field(default=None)
    version: int = Field(default=None)
    df_created_by: str = Field(default=None)
    df_created: datetime = Field(default=None)
    start_period: int = Field(default=None, exclude=True)
    plan_type: str | None = Field(default=None, exclude=True)
    is_approved: bool = Field(default=False)


class DFDataCreate(DFData):
    df_type: DFType
    start_period: int
    plan_type: str | None


class DFDataUpdate(DFData):
    pass


class DFDataResponse(DFData):
    df_plan_info: DFPlanDataResponse | None = Field(default=None, exclude=True)
    df_type: DFType
    id: int

    @computed_field(return_type=str)
    @property
    def monitoring(self):
        return f"{self.start_period} {self.plan_type}"

    @field_serializer("df_created")
    def serialize_df_created(self, df_created: datetime, _info):
        if self.df_created:
            return self.df_created.strftime("%d.%m.%Y %H:%M")
        return None


class DFDataListResponse(ConfBaseModel):
    df_data: list[DFDataResponse]


class DFCatalog(ConfBaseModel):
    """Структура для пользовательского каталога ДФ"""

    df_type: DFType
    row_df_data_uuid: _uuid.UUID = Field(default=None)
    row_df_data: DFDataResponse
    plan_date: datetime | None = Field(default=None)
    fact_date: datetime | None = Field(default=None)


class DFCatalogCreate(DFCatalog):
    pass


class DFCatalogUpdate(ConfBaseModel):
    responsible_user_id: int | None = Field(default=None)
    name: str | None = Field(default=None)
    source_department: str | None = Field(default=None)
    plan_date: datetime | None = Field(default=None)
    fact_date: datetime | None = Field(default=None)
    report_date: datetime | None = Field(default=None)


class DFCatalogResponse(ConfBaseModel):
    id: int
    row_df_data: DFDataResponse | None
    plan_date: datetime | None = Field(default=None, exclude=True)
    fact_date: datetime | None = Field(default=None)
    report_url: str | None = Field(default=None)

    @field_serializer("fact_date")
    def serialize_fact_date(self, fact_date: datetime, _info):
        if fact_date:
            return fact_date.strftime("%d.%m.%Y %H:%M")
        return None

    @computed_field(return_type=int | None)
    @property
    def plan_data_id(self):
        if self.row_df_data and self.row_df_data.df_plan_info:
            return self.row_df_data.df_plan_info.id
        return None

    @computed_field(return_type=str)
    @property
    def color_status(self):
        if self.row_df_data and self.row_df_data.df_plan_info:
            deadline = self.row_df_data.df_plan_info.deadline
            df_created_date = (
                self.row_df_data.df_created.date()
                if self.row_df_data.df_created
                else None
            )
            if df_created_date and deadline >= df_created_date:
                return COLOR_STATUS_TYPE.COMPLETED
            if df_created_date and deadline < df_created_date:
                return COLOR_STATUS_TYPE.FUCKUP
        return COLOR_STATUS_TYPE.UNKNOW.value

    @computed_field(return_type=str | None)
    @property
    def name(self):
        if self.row_df_data and self.row_df_data.df_plan_info:
            return self.row_df_data.df_plan_info.description
        return None

    @computed_field(return_type=str | None)
    @property
    def source_department(self):
        if self.row_df_data and self.row_df_data.df_plan_info:
            return self.row_df_data.df_plan_info.source_department
        return None

    @computed_field(return_type=list | None)
    @property
    def responsible_users(self):
        if self.row_df_data and self.row_df_data.df_plan_info:
            return self.row_df_data.df_plan_info.responsible_users
        return None

    @computed_field(return_type=str | None)
    @property
    def deadline(self):
        if (
            self.row_df_data
            and self.row_df_data.df_plan_info
            and self.row_df_data.df_plan_info.deadline
        ):
            return str(self.row_df_data.df_plan_info.deadline.strftime("%d.%m.%Y"))
        return None

    @computed_field(return_type=str | None)
    @property
    def monitoring(self):
        if self.row_df_data:
            return self.row_df_data.monitoring
        return None


class DFCatalogListResponse(ConfBaseModel):
    df_catalog: list[DFCatalogResponse]


class DFExcelFileResponse(ConfBaseModel):
    file_name: str
    file_path: str
    is_error: bool = False


class DFReportData(ConfBaseModel):
    df_id: int
    value: str | None = Field(default=None)
    description: str | None = Field(default=None)
    row_id: int
    order_num: int
