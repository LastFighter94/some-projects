import pandas as pd
from openpyxl import worksheet

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import CarexStructureDataError
from exceptions.api import CarexYearsDataError
from exceptions.api import CashFlowDataError
from exceptions.api import DiscountFlowDataError
from exceptions.api import ExpenseRelativeDataError
from exceptions.api import ExpenseStructureDataError
from exceptions.api import GeologValuesDataError
from exceptions.api import NPVFCFDataError
from exceptions.api import NPVPlanForecastDataError
from exceptions.api import ParserCategoryNotFoundError
from models.projects.investment_projects import InvestmentProjectModel
from models.temp.monitoring_catalog import MonitoringCatalogModel
from schemas.projects.investment_project import InvestmentProject
from schemas.temp.npv_plan_forecast import NPVPlanForecastFromFileResponse
from schemas.temp.npv_plan_forecast import NPVPlanForecastUpsert
from schemas.temp.parser_data import GraphPassportUnFromFileResponse
from schemas.temp.parser_data import NPVFCFFromFileResponse
from schemas.temp.parser_data import ParserDataDTO
from shared.excel_templates.templates import NPVPlanForecastDataTemplate

NPV_FCF = "NPV/FCF"


class ImportTempDataFromExcel:
    """
    Загрузка временных данных:
        `Графики Паспорта УН`,
        `NPV План-Прогноз`
         из Excel-файла
    """

    def _save_values_data_to_parser_data(
        self, uow_manager: SyncUnitOfWorkManager, value_list: list[ParserDataDTO]
    ):
        with uow_manager as uow:
            uow.parser_data.bulk_create_parser_data(value_list)

    def _check_headers_npv_plan_forecast(
        self, header_row: int, header_column: int, ws: worksheet
    ) -> worksheet:
        headers = [
            "год",
            "Продукт",
            "NPV утв",
            "Накоп. NPV утв",
            "NPV утв со Сжиганием",
            "Накоп. NPV утв со Сжиганием",
            "NPV прогноз",
            "Накоп. NPV прогноз",
            "NPV прогноз со Сжиганием",
            "Накоп. NPV прогноз со Сжиганием",
        ]

        for col, header in enumerate(headers, 0):
            if (
                str(ws.cell(row=header_row, column=header_column + col).value).lower()
                != header.lower()
            ):
                raise CarexStructureDataError(
                    f"На строке {header_row} в столбце {header_column + col} нет заголовка '{header}'!"
                )

        return ws

    def _read_data_from_excel_geolog_values_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "geolog_values"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise GeologValuesDataError(str(exc))

        return result

    def _read_data_from_excel_capex_years_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "capex_years"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise CarexYearsDataError(str(exc))

        return result

    def _read_data_from_excel_capex_structure_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "capex_structure"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list,
                    skiprows=1,
                    index_col=0,
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year) if str(year).find("Unnamed") == -1 else None,
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise CarexStructureDataError(str(exc))

        return result

    def _read_data_from_excel_expense_structure_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "expense_structure"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise ExpenseStructureDataError(str(exc))

        return result

    def _read_data_from_excel_npv_fcf(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
        sheet_name: str | None,
    ) -> list[ParserDataDTO]:
        current_list = sheet_name if sheet_name else NPV_FCF

        result = []
        to_parse = pd.ExcelFile(from_file)
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(skiprows=2, index_col=0)
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise NPVFCFDataError(str(exc))

        return result

    def _read_data_from_excel_expense_relative_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "expense_relative"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise ExpenseRelativeDataError(str(exc))

        return result

    def _read_data_from_excel_cash_flow_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "cash_flow"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise CashFlowDataError(str(exc))

        return result

    def _read_data_from_excel_discount_flow_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        investment_project_id: int,
        monitoring_id: int,
        user_id: int | None,
    ) -> list[ParserDataDTO]:
        current_list = "discount_flow"

        result = []
        to_parse = pd.ExcelFile(from_file)
        if current_list not in to_parse.sheet_names:
            return []
        try:
            with uow_manager as uow:
                categories = {}
                parser_type = uow.parser_data_type.get_or_create_parser_data_type(
                    current_list
                )
                df_data = to_parse.parse(
                    sheet_name=current_list, skiprows=1, index_col=0
                )
                for header, row in df_data.iterrows():
                    for year in df_data.columns:
                        if str(header) == "nan":
                            return result
                        value = row.loc[year]
                        category = categories.get(header)
                        if not category:
                            category = uow.parser_category.get_by_name_parser_category(
                                header
                            )
                            if not category:
                                raise ParserCategoryNotFoundError(header, current_list)
                            categories[header] = category
                        parser_data = ParserDataDTO(
                            investment_project_id=investment_project_id,
                            monitoring_id=monitoring_id,
                            category_id=category.id,
                            type_id=parser_type.id,
                            date=str(year),
                            value=value,
                            updated_by_id=user_id,
                        )
                        result.append(parser_data)
        except ParserCategoryNotFoundError:
            raise
        except Exception as exc:
            raise DiscountFlowDataError(str(exc))

        return result

    def _read_data_from_excel_npv_plan_forecast(
        self, uow_manager: SyncUnitOfWorkManager, from_file: str
    ) -> tuple[list[NPVPlanForecastUpsert], InvestmentProject]:
        ip_row = 1
        ip_column = 1
        header_row = 3
        header_column = 1
        start_data_row = 4
        start_data_column = 1

        result = []
        to_parse = NPVPlanForecastDataTemplate
        to_parse.from_file = from_file
        workbook = to_parse()
        current_row = ip_row
        current_invest_project = None
        try:
            ws = workbook["NPV_Plan_Forecast"]
            with uow_manager as uow:
                investment_project_name = ws.cell(row=ip_row, column=ip_column).value
                project = uow.invest_projects.get_by_name(investment_project_name)
                if not project:
                    raise NPVPlanForecastDataError(
                        f"Ошибка в названии инвест. проекта: {investment_project_name}!"
                    )
                current_row = header_row
                ws = self._check_headers_npv_plan_forecast(
                    header_row, header_column, ws
                )

                current_row = start_data_row
                current_column = start_data_column
                while True:
                    year = ws.cell(row=current_row, column=current_column).value
                    product = ws.cell(row=current_row, column=current_column + 1).value
                    npv_approv = ws.cell(
                        row=current_row, column=current_column + 2
                    ).value
                    npv_approv = None if npv_approv == "null" else npv_approv
                    npv_accum = ws.cell(
                        row=current_row, column=current_column + 3
                    ).value
                    npv_accum = None if npv_accum == "null" else npv_accum
                    npv_approv_burn = ws.cell(
                        row=current_row, column=current_column + 4
                    ).value
                    npv_approv_burn = (
                        None if npv_approv_burn == "null" else npv_approv_burn
                    )
                    npv_approv_accum_burn = ws.cell(
                        row=current_row, column=current_column + 5
                    ).value
                    npv_approv_accum_burn = (
                        None
                        if npv_approv_accum_burn == "null"
                        else npv_approv_accum_burn
                    )
                    npv_forecast = ws.cell(
                        row=current_row, column=current_column + 6
                    ).value
                    npv_forecast = None if npv_forecast == "null" else npv_forecast
                    npv_accum_forecast = ws.cell(
                        row=current_row, column=current_column + 7
                    ).value
                    npv_accum_forecast = (
                        None if npv_accum_forecast == "null" else npv_accum_forecast
                    )
                    npv_forecast_burn = ws.cell(
                        row=current_row, column=current_column + 8
                    ).value
                    npv_forecast_burn = (
                        None if npv_forecast_burn == "null" else npv_forecast_burn
                    )
                    npv_accum_forecast_burn = ws.cell(
                        row=current_row, column=current_column + 9
                    ).value
                    npv_accum_forecast_burn = (
                        None
                        if npv_accum_forecast_burn == "null"
                        else npv_accum_forecast_burn
                    )
                    if all(
                        [
                            value is None
                            for value in [
                                year,
                                product,
                                npv_approv,
                                npv_accum,
                                npv_approv_burn,
                                npv_approv_accum_burn,
                                npv_forecast,
                                npv_accum_forecast,
                                npv_forecast_burn,
                                npv_accum_forecast_burn,
                            ]
                        ]
                    ):
                        break
                    npv_data = NPVPlanForecastUpsert(
                        year=year,
                        product=product,
                        npv_approv=npv_approv,
                        npv_accum=npv_accum,
                        npv_approv_burn=npv_approv_burn,
                        npv_approv_accum_burn=npv_approv_accum_burn,
                        npv_forecast=npv_forecast,
                        npv_accum_forecast=npv_accum_forecast,
                        npv_forecast_burn=npv_forecast_burn,
                        npv_accum_forecast_burn=npv_accum_forecast_burn,
                        investment_project=project,
                    )
                    if not current_invest_project:
                        current_invest_project = npv_data.investment_project
                    current_row += 1
                    result.append(npv_data)

        except Exception as exc:
            raise NPVPlanForecastDataError(str(exc))

        return result, current_invest_project

    def _save_npv_plan_forecast_data_to_db(
        self, uow_manager: SyncUnitOfWorkManager, npv_list: list[NPVPlanForecastUpsert]
    ) -> int:
        with uow_manager as uow:
            records_count = uow.npv_data.upsert_npv_plan_forecast(npv_list)
            return records_count

    def parse_data_npv_fcf(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        monitoring_id: int | None,
        investment_project_id: int | None,
        user_id: int | None,
        sheet_name: str | None,
    ) -> NPVFCFFromFileResponse:
        result = NPVFCFFromFileResponse()

        new_es_list = self._read_data_from_excel_npv_fcf(
            uow_manager,
            from_file,
            investment_project_id,
            monitoring_id,
            user_id,
            sheet_name,
        )

        self._save_values_data_to_parser_data(uow_manager, new_es_list)

        result.message.append(f"Импорт {len(new_es_list)} записей успешно завершен!")
        return result

    def parse_data_gpun_new(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        monitoring_version: MonitoringCatalogModel,
        investment_project: InvestmentProjectModel,
        user_id: int | None,
    ) -> GraphPassportUnFromFileResponse:
        result = GraphPassportUnFromFileResponse()

        new_gv_list = self._read_data_from_excel_geolog_values_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_cy_list = self._read_data_from_excel_capex_years_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_cs_list = self._read_data_from_excel_capex_structure_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_es_list = self._read_data_from_excel_expense_structure_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_er_list = self._read_data_from_excel_expense_relative_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_cf_list = self._read_data_from_excel_cash_flow_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )
        new_df_list = self._read_data_from_excel_discount_flow_new(
            uow_manager,
            from_file,
            investment_project.id,
            monitoring_version.id,
            user_id,
        )

        for item_list in [
            new_gv_list,
            new_cy_list,
            new_cs_list,
            new_es_list,
            new_er_list,
            new_cf_list,
            new_df_list,
        ]:
            self._save_values_data_to_parser_data(uow_manager, item_list)

        result.message.append(f"Текущий инвест. проект: {investment_project.name}!")
        result.message.append(
            f"Текущая версия мониторинга: {monitoring_version.full_name}!"
        )
        result.message.append("Импорт успешно завершен!")
        return result

    def parse_data_npv(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
    ) -> NPVPlanForecastFromFileResponse:
        result = NPVPlanForecastFromFileResponse()
        npv_list, invest_project = self._read_data_from_excel_npv_plan_forecast(
            uow_manager, from_file
        )

        npv_records_count = self._save_npv_plan_forecast_data_to_db(
            uow_manager, npv_list
        )

        result.message.append(f"Текущий инвест. проект: {invest_project.name}!")
        result.message.append(
            f"Успешно импортировано {npv_records_count} записей с листа NPV_Plan_Forecast!"
        )
        return result
