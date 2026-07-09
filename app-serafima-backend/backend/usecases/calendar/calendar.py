from dataclasses import dataclass
from datetime import date
from typing import Optional

from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from schemas.calendar import CalendarDataResponse


@dataclass
class GetCalendarListUseCase:
    uow_manager: SyncUnitOfWorkManager
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    host: str = ""

    def __call__(self) -> list[CalendarDataResponse]:
        def _get_df_report_url(df_id: int):
            removed_host = self.host.split("/")[:-1]
            host = "/".join(removed_host)
            return f"{host}/api/v1/df/report/{df_id}"

        result = []
        with self.uow_manager as uow:
            calendar_list = uow.calendar.get_all(
                self.start_date,
                self.end_date,
            )
        for item in calendar_list:
            for df_data in item.df_catalogs:
                if not df_data.row_df_data:
                    continue
                df_data.report_url = _get_df_report_url(df_data.id)
            reports = []
            for camunda_report in item.camunda_reports:
                if camunda_report.plan_document_id:
                    reports.append(camunda_report)
            item.camunda_reports = reports
            result.append(
                CalendarDataResponse.model_validate(item, from_attributes=True)
            )
        final_result = []
        for item in result:
            plan_reports_not_null = []
            for plan in item.plan_reports:
                if plan.document_status:
                    plan.__delattr__("document_status")
                    plan_reports_not_null.append(plan)
            item.plan_reports = plan_reports_not_null
            final_result.append(item)
        return final_result


@dataclass
class UpdateCalendarDataUseCase:
    uow_manager: SyncUnitOfWorkManager

    def _update_from_df_catalog(self, uow: SyncUnitOfWork):
        new_df_catalog_list = uow.df_data.get_catalog_by_filter()
        calendars = {}
        for df_catalog in new_df_catalog_list:
            if not df_catalog.row_df_data:
                continue
            if df_catalog.row_df_data.df_plan_info:
                current_date = df_catalog.row_df_data.df_plan_info.deadline
            else:
                current_date = df_catalog.row_df_data.df_created.date()
            calendar = calendars.get(current_date)
            if not calendar:
                calendar = uow.calendar.get_or_create(
                    current_date,
                    description=f"Данные на {current_date.strftime('%d.%m.%Y')}",
                )
                calendars[current_date] = calendar
            df_catalog.calendar_id = calendar.id
            calendar.df_catalogs.append(df_catalog)

    def _update_from_camunda_report(self, uow: SyncUnitOfWork):
        new_camunda_reports = uow.camunda.get_all_camunda_files_assignments(is_new=True)
        calendars = {}
        for message in new_camunda_reports:
            current_date = message.completion_date
            calendar = calendars.get(current_date)
            if not calendar:
                calendar = uow.calendar.get_or_create(
                    current_date,
                    description=f"Данные на {current_date.strftime('%d.%m.%Y')}",
                )
                calendars[current_date] = calendar
            message.calendar_id = calendar.id
            calendar.camunda_reports.append(message)

    def _update_from_df_plan_info(self, uow: SyncUnitOfWork):
        plan_info_list = uow.df_data.get_df_plan_info_all(is_new=True)
        calendars = {}
        for plan_data in plan_info_list:
            current_date = plan_data.deadline
            calendar = calendars.get(current_date)
            if not calendar:
                calendar = uow.calendar.get_or_create(
                    current_date,
                    description=f"Данные на {current_date.strftime('%d.%m.%Y')}",
                )
                calendars[current_date] = calendar
            plan_data.calendar_id = calendar.id
            calendar.df_plan_catalogs.append(plan_data)

    def _update_from_df_document(self, uow: SyncUnitOfWork):
        document_list = uow.df_data.get_df_documents_all(is_new=True)
        calendars = {}
        for plan_doc in document_list:
            current_date = plan_doc.current_date
            calendar = calendars.get(current_date)
            if not calendar:
                calendar = uow.calendar.get_or_create(
                    current_date,
                    description=f"Данные на {current_date.strftime('%d.%m.%Y')}",
                )
                calendars[current_date] = calendar
            plan_doc.calendar_id = calendar.id
            calendar.plan_reports.append(plan_doc)

    def __call__(self):
        with self.uow_manager as uow:
            self._update_from_df_catalog(uow)
            self._update_from_camunda_report(uow)
            self._update_from_df_document(uow)
            self._update_from_df_plan_info(uow)
