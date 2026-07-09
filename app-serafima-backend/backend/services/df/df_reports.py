import os
from abc import ABC
from abc import abstractmethod
from datetime import datetime

from openpyxl import Workbook
from openpyxl import worksheet
from openpyxl.styles import Alignment
from openpyxl.styles import Border
from openpyxl.styles import Font
from openpyxl.styles import PatternFill
from openpyxl.styles import Side

from database.unit_of_work import SyncUnitOfWork
from models.df.df_data import DFType
from schemas.df.df_data import DFCatalog
from schemas.df.df_data import DFExcelFileResponse
from schemas.df.df_data import DFReportData
from schemas.general import convert_date
from settings import config
from shared.excel_templates.templates import DF01Template
from shared.excel_templates.templates import DF02Template
from shared.excel_templates.templates import DF03Template
from shared.excel_templates.templates import DF04Template
from shared.excel_templates.templates import DF06Template
from shared.excel_templates.templates import DF07Template
from shared.excel_templates.templates import DF08Template


class ExportCustomDF(ABC):
    """
    Класс для выгрузки ДФ
    """

    _is_error = False

    def get_queryset(
        self, uow_manager: SyncUnitOfWork, df_type: str, uuid: str, plan_type: str
    ) -> list[DFReportData]:
        self._is_error = False
        queryset = uow_manager.df_data.get_df_report(df_type, uuid, plan_type)
        if not queryset:
            self._is_error = True
        return queryset

    @abstractmethod
    def _write_data_in_excel(
        self, uow_manager: SyncUnitOfWork, df_data: DFCatalog
    ) -> Workbook:
        pass

    def create_df_report(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> DFExcelFileResponse:
        if not os.path.exists(config.DF_EXCEL_REPORT_FOLDER):
            os.makedirs(config.DF_EXCEL_REPORT_FOLDER)

        workbook = self._write_data_in_excel(uow_manager, df_data)
        file_name = f"df_report_{df_data.id}.xlsx"
        if df_data.row_df_data and df_data.row_df_data.df_plan_info:
            file_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.start_period}_{df_data.row_df_data.plan_type}.xlsx"
        file_path = f"{config.DF_EXCEL_REPORT_FOLDER}/{file_name}"
        workbook.save(filename=file_path)
        return DFExcelFileResponse(
            file_name=file_name, file_path=file_path, is_error=self._is_error
        )


class ExportDF01(ExportCustomDF):
    """
    Класс для выгрузки ДФ01
    """

    def _get_column_position(self, for_item: DFReportData) -> int:
        cell_by_title = {
            "наименование скважины": 1,
            "наименование месторождения": 2,
            "наименование лицензионного участка": 3,
            "вид скважины": 5,
            "назначение скважины": 6,
            "конструкция скважины": 7,
            "тип заканчивания": 8,
            "количество пилотов": 9,
            "система координат": 10,
            "x точка входа в коллектор": 11,
            "y точка входа в коллектор": 12,
            "x забой": 13,
            "y забой": 14,
            "длина гс": 15,
            "статус скважины": 16,
            "интервал отбора керна, м.": 17,
            "объем отбора керна, м.": 18,
            "ипт": 19,
            "приоритет бурения скважины на кп": 20,
        }
        return cell_by_title.get(for_item.description.lower(), -1)

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_01"""

        workbook = DF01Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        queryset = self.get_queryset(
            uow_manager, DFType.DF_01.value, df_uuid, df_plan_type
        )
        row = 1
        column = 1
        last_row = -1
        for item in queryset:
            if last_row != item.row_id:
                last_row = item.row_id
                row += 1

            column = self._get_column_position(item)
            if column == -1:
                continue
            active_worksheet.cell(row=row, column=column).value = item.value

        return workbook


class ExportDF02(ExportCustomDF):
    """
    Класс для выгрузки ДФ02
    """

    _cell_by_title = {
        "код МВЗ": 1,
        "код 1C НСИ": 2,
        "месторождение": 3,
        "участок недр": 4,
        "наименование объекта": 5,
        "землеотвод наличие": 6,
        "землеотвод дата": 7,
        "дата мобилизации БО": 8,
        "дата готовности объекта": 9,
        "дата начала (плановые данные)": 10,
        "дата завершения (плановые данные)": 11,
        "дата начала (фактические данные)": 12,
        "дата завершения (фактические данные)": 13,
        "процент выполнения": 14,
        "тип площадки": 15,
        "общая площадь насыпи, м2": 16,
        "общая площадь выемки, м2": 17,
        "общий объем насыпи, м3": 18,
        "общий объем выемки, м3": 19,
        "объем зем. работ, м3 ВСЕГО": 20,
        "объем зем. работ по площадке, м3 ОСТАТОК": 21,
        "шлам, факела, амбары и септики, м3": 22,
        "валка леса КП, Га": 23,
        "тип проезда": 24,
        "длина коридора, м": 25,
        "ширина коридора, м": 26,
        "объем зем. работ по коридору, м3 ОСТАТОК": 28,
        "проезд за шламовыми амбарами, м3": 29,
        "карьеры": 30,
        "средняя дальность возки грунта, км": 31,
        "подготовительная техника Валочная": 32,
        "подготовительная техника Трелевочные тракторы": 33,
        "подготовительная техника Харвестеры": 34,
        "подготовительная техника Экскаваторы": 35,
        "подготовительная техника Бульдозеры": 36,
        "подготовительная техника Грунтовые катки": 37,
        "подготовительная техника Автосамосвалы": 38,
        "примечания": 39,
    }

    def _get_column_position(self, for_item: DFReportData) -> int:
        if for_item.description:
            for_item.description = for_item.description.strip().lower()
        return self._cell_by_title.get(for_item.description, None)

    def _create_row_borders(
        self, ws: worksheet, row: int, column_from: int, columnt_to: int
    ) -> worksheet:
        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        font = Font(name="Arial", size="10", color="000000")

        for column in range(column_from, columnt_to):
            value_cell = ws.cell(row=row, column=column)
            value_cell.border = border
            value_cell.font = font
        return ws

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_02"""

        workbook = DF02Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        self._cell_by_title = {
            k.strip().lower(): v for k, v in self._cell_by_title.items()
        }

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        doc_name = ""
        source_department = ""
        if df_data.row_df_data.df_plan_info:
            if (
                df_data.row_df_data.df_plan_info.description
                and df_data.row_df_data.plan_type
            ):
                doc_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.plan_type}"
            source_department = df_data.row_df_data.df_plan_info.source_department

        active_worksheet["D3"].value = doc_name
        updated_at = convert_date(df_data.row_df_data.df_created.date())
        current_year = datetime.now().year
        active_worksheet["D4"].value = f"{active_worksheet['D4'].value} {updated_at}"
        active_worksheet[
            "D5"
        ].value = f"{active_worksheet['D5'].value} {current_year}-{current_year+2}"

        active_worksheet[
            "D6"
        ].value = f"{active_worksheet['D6'].value} {source_department}"

        queryset = self.get_queryset(
            uow_manager, DFType.DF_02.value, df_uuid, df_plan_type
        )

        # сдвиг сверху в строках
        start_row = 11
        row = start_row

        _column_min = 2
        _column_max = 42

        # сдвиг слева в столбцах
        delta_column = 2

        last_row = -1

        idx = 0

        for item in queryset:
            if last_row != item.row_id:
                if last_row != -1:
                    active_worksheet = self._create_row_borders(
                        active_worksheet, row, _column_min, _column_max
                    )
                last_row = item.row_id
                row += 1
                idx += 1

            column = self._get_column_position(item)
            if not column:
                continue
            value = item.value
            if value and item.description.find("дата") != -1:
                try:
                    value = convert_date(
                        datetime.strptime(value, "%Y-%m-%d %H:%M:%S").date()
                    )
                except Exception:
                    value = convert_date(datetime.strptime(value, "%Y-%m-%d").date())

            value_cell = active_worksheet.cell(row=row, column=column + delta_column)
            value_cell.value = value

            idx_cell = active_worksheet.cell(row=row, column=2)
            idx_cell.value = idx

        if row > start_row:
            active_worksheet = self._create_row_borders(
                active_worksheet, row, _column_min, _column_max
            )

        return workbook


class ExportDF03(ExportCustomDF):
    """
    Класс для выгрузки ДФ03
    """

    _cell_by_title = {
        "карточка": [1, 5, 9],
        "месторождение": 2,
        "участок недр": 3,
        "куст": 4,
        "назначение скважины": 6,
        "конструкция скважины": 7,
        "категория скважины": 8,
        "тип закачивания скважины": 10,
        "количество пилотов": 11,
        "причина ЗБС": 12,
        "основная скважина (для ЗБС)": 13,
        "координаты (Т2), X": 14,
        "координаты (Т2), Y": 15,
        "координаты (Т3), X": 16,
        "координаты (Т3), Y": 17,
        "длина ГС": 18,
        "статус бурения": 19,
        "Состояние по фонду": 20,
        "интервал отбор керна": 21,
        "объем отбора, м": 22,
        "количество суток на ИПТ, сут": 23,
        "буровая установка": 24,
        "бригада": 25,
        "НЕ ВЫГРУЖАЕТСЯ": 26,
        "буровой подрядчик": 27,
        "Плановая проходка по скважине, м": 28,
        "движение буровой установки: откуда": 29,
        "движение буровой установки: куда": 30,
        "тип проезда": 31,
        "бурение и крепление скважины: дата начала бурения": 36,
        "бурение и крепление скважины: дата окончания бурения": 37,
        "продолжительность бурения, сут": 38,
        "освоение/испытание, сут": 39,
        "продолжение бурения": 43,
    }

    _sum_formula = {
        47: "=SUM(AV%s:BG%s)",
        61: "=SUM(BJ%s:BU%s)",
        75: "=SUM(BX%s:CI%s)",
        89: "=SUM(CL%s:CW%s)",
        103: "=SUM(CZ%s:DK%s)",
        117: "=SUM(DN%s:DY%s)",
    }

    def _add_fields(self):
        year = datetime.now().year - 1
        start_column = 44
        for y in range(year, year + 6):
            self._cell_by_title[f"коммерческая скорость бурения, м/ст*м {y}"] = (
                start_column + (y - year) * 14
            )
            self._cell_by_title[f"проходка. м {y}"] = start_column + 1 + (y - year) * 14
            self._cell_by_title[f"проходка, м, январь {y}"] = (
                start_column + 2 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, февраль {y}"] = (
                start_column + 3 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, март {y}"] = (
                start_column + 4 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, апрель {y}"] = (
                start_column + 5 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, май {y}"] = (
                start_column + 6 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, июнь {y}"] = (
                start_column + 7 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, июль {y}"] = (
                start_column + 8 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, август {y}"] = (
                start_column + 9 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, сентябрь {y}"] = (
                start_column + 10 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, октябрь {y}"] = (
                start_column + 11 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, ноябрь {y}"] = (
                start_column + 12 + (y - year) * 14
            )
            self._cell_by_title[f"проходка, м, декабрь {y}"] = (
                start_column + 13 + (y - year) * 14
            )

        self._cell_by_title = {
            k.strip().lower(): v for k, v in self._cell_by_title.items()
        }

    def _get_column_position(self, for_item: DFReportData) -> int | list[int]:
        if for_item.description:
            for_item.description = for_item.description.strip().lower()
        return self._cell_by_title.get(for_item.description, None)

    def _complete_row(
        self, ws: worksheet, row: int, column_from: int, columnt_to: int
    ) -> worksheet:
        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        font = Font(name="Arial", size="10", color="000000")

        for column in range(column_from, columnt_to):
            value_cell = ws.cell(row=row, column=column)
            value_cell.border = border
            value_cell.font = font

        for key in self._sum_formula.keys():
            value = self._sum_formula[key] % (row, row)
            ws.cell(row=row, column=key).value = value
        return ws

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_03"""

        workbook = DF03Template()
        active_worksheet = workbook.active

        _column_min = 2
        _column_max = 130

        if not df_data.row_df_data:
            return workbook

        self._add_fields()

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        queryset = self.get_queryset(
            uow_manager, DFType.DF_03.value, df_uuid, df_plan_type
        )

        doc_name = ""
        source_department = ""
        if df_data.row_df_data.df_plan_info:
            if (
                df_data.row_df_data.df_plan_info.description
                and df_data.row_df_data.plan_type
            ):
                doc_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.plan_type}"
            source_department = df_data.row_df_data.df_plan_info.source_department

        active_worksheet["D3"].value = doc_name
        updated_at = convert_date(df_data.row_df_data.df_created.date())
        current_year = datetime.now().year
        active_worksheet["D4"].value = f"{active_worksheet['D4'].value} {updated_at}"
        active_worksheet[
            "D5"
        ].value = f"{active_worksheet['D5'].value} {current_year}-{current_year+2}"

        active_worksheet[
            "D6"
        ].value = f"{active_worksheet['D6'].value} {source_department}"

        # сдвиг сверху в строках
        start_row = 11
        row = start_row
        # сдвиг слева в столбцах
        delta_column = 2

        last_row = -1

        idx = 0
        for item in queryset:
            if last_row != item.row_id:
                if last_row != -1:
                    active_worksheet = self._complete_row(
                        active_worksheet, row, _column_min, _column_max
                    )
                last_row = item.row_id
                idx += 1
                row += 1

            column_data = self._get_column_position(item)
            if not column_data:
                continue

            value = item.value
            if not value:
                continue

            if item.description.find("дата") != -1:
                try:
                    value = convert_date(
                        datetime.strptime(value, "%Y-%m-%d %H:%M").date()
                    )
                except Exception:
                    value = convert_date(datetime.strptime(value, "%Y-%m-%d").date())
            else:
                try:
                    value = round(float(item.value), 2)
                except Exception:
                    value = item.value

            if isinstance(column_data, list):
                for column in column_data:
                    value_cell = active_worksheet.cell(
                        row=row, column=column + delta_column
                    )
                    value_cell.value = value
                continue

            value_cell = active_worksheet.cell(
                row=row, column=column_data + delta_column
            )
            value_cell.value = value

            idx_cell = active_worksheet.cell(row=row, column=2)
            idx_cell.value = idx

        if row > start_row:
            active_worksheet = self._complete_row(
                active_worksheet, row, _column_min, _column_max
            )

        return workbook


class ExportDF04(ExportCustomDF):
    """
    Класс для выгрузки ДФ04
    """

    def _get_column_position(self, for_item: DFReportData) -> int:
        cell_by_title = {
            "Источник": 1,
            "Группа ГТМ": 2,
            "Вид ГТМ": 3,
            "Месторождение": 4,
            "Участок недр": 5,
            "Куст": 6,
            "Скважина": 7,
            "Конструкция скважины": 8,
            "Категория скважины(Добывающая /Нагнетательная)": 9,
            "Назначение скважины": 10,
            "Вид скважины": 11,
            "Дата окончания строительства (из ДФ_03)": 12,
            "Дата окончания ГРП": 13,
            "Дата окончания КРС": 14,
            "Дата ввода скважины в работу": 15,
            "Прирост дебита жидкости, м3/сут; Прирост дебита газа, тыс. м3/сут; Прирост приемистости воды, м3/сут; Закачка газа, тыс м3/сут; (ВГВ Прирост приемистости газа, тыс. м3/сут)": 16,
            "Обводненность, %.": 17,
            "Прирост добычи нефти,т/сут;(ВГВ Прирост приемистости воды,м3/сут)": 18,
            "Комментарий": 19,
            "МГРП/ГРП,(тип заканчивания)": 20,
            "Количество стадий ГРП": 21,
            "Объем к отработке после ГРП": 23,
            "Потребность компрессор": 24,
            "Потребность ГНКТ": 25,
            "Потребность ЗОС": 26,
            "Категория затрат текущие/капитальные": 27,
            "ФОН/ЭЦН": 28,
            "H2S, PPM": 29,
        }
        return cell_by_title.get(for_item.description, None)

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_04"""

        workbook = DF04Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        queryset = self.get_queryset(
            uow_manager, DFType.DF_04.value, df_uuid, df_plan_type
        )

        # сдвиг сверху в строках
        row = 7

        # сдвиг слева в столбцах
        delta_column = 1

        last_row = -1

        for idx, item in enumerate(queryset, 1):
            if last_row != item.row_id:
                last_row = item.row_id
                row += 1
                active_worksheet.cell(row=row, column=1).value = idx

            column = self._get_column_position(item)
            if not column:
                continue

            active_worksheet.cell(
                row=row, column=column + delta_column
            ).value = item.value

        return workbook


class ExportDF06(ExportCustomDF):
    """
    Класс для выгрузки ДФ06
    """

    def _check_month_value(self, value: str) -> bool:
        months = [
            "январь",
            "февраль",
            "март",
            "апрель",
            "май",
            "июнь",
            "июль",
            "август",
            "сентябрь",
            "октябрь",
            "ноябрь",
            "декабрь",
        ]
        return value.lower() in months

    def _get_month_offset(self, month: str) -> bool:
        _month = month.lower()
        offset = {
            "январь": 0,
            "февраль": 1,
            "март": 2,
            "апрель": 3,
            "май": 4,
            "июнь": 5,
            "июль": 6,
            "август": 7,
            "сентябрь": 8,
            "октябрь": 9,
            "ноябрь": 10,
            "декабрь": 11,
        }
        return offset[_month]

    def _parse_column_for_date_value(
        self, for_item: DFReportData
    ) -> tuple[str, int] | None:
        """
        Проверка полей со значениями по месяцам
        Например, "январь 2024"
        """
        values = for_item.description.split()
        if len(values) < 2:
            return None
        if not self._check_month_value(values[0]):
            return None
        try:
            int(values[1])
        except Exception:
            return None
        return values[0], values[1]

    def _get_column_position(self, for_item: DFReportData) -> int:
        cell_by_title = {
            "наименование показателя": 3,
            "продукт": 4,
            "месторождение": 5,
            "участок недр": 6,
            "скважина": 7,
            "куст": 8,
            "обьект сбора и подготовки": 9,
            "объект подготовки": 10,
        }
        return cell_by_title.get(for_item.description, None)

    def _draw_year_cell(
        self,
        ws: worksheet,
        year_header_row: int,
        start_year_column: int,
        from_year: int,
        to_year: int,
    ):
        for idx, year in enumerate(range(from_year, to_year + 1)):
            year_cell = ws.cell(
                row=year_header_row, column=start_year_column + 12 * idx
            )
            year_cell.value = year
            start_column = start_year_column + 12 * idx
            ws.merge_cells(
                start_row=year_header_row,
                start_column=start_column,
                end_row=year_header_row,
                end_column=start_column + 11,
            )

        return ws

    def _complete_row(
        self, ws: worksheet, row: int, column_from: int, columnt_to: int
    ) -> worksheet:
        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        font = Font(name="Arial", size="10", color="000000")

        for column in range(column_from, columnt_to):
            value_cell = ws.cell(row=row, column=column)
            value_cell.border = border
            value_cell.font = font

    def _draw_date_cell(
        self,
        ws: worksheet,
        month: str,
        year: int,
        min_year: int,
        max_year: int,
        value: str | float,
        current_row: int,
        date_header_row: int,
        year_header_row: int,
        date_values_offset: int,
        border: Border,
        current_date_cell: int,
    ) -> worksheet:
        center_bottom = Alignment(horizontal="center", vertical="bottom")
        center = Alignment(horizontal="center")

        font = Font()
        font.name = "Arial"
        font.size = 10
        font.color = "FFFFFF"
        font.bold = True

        fill_pattern = PatternFill(
            fill_type="solid", start_color="155c48", end_color="155c48"
        )

        current_date_cell = (year - min_year) * 12 + self._get_month_offset(month)

        year_header_cell = ws.cell(
            row=year_header_row, column=date_values_offset + current_date_cell
        )
        year_header_cell.alignment = center
        year_header_cell.fill = fill_pattern
        year_header_cell.border = border

        cell_with_fill = ws.cell(
            row=date_header_row, column=date_values_offset + current_date_cell
        )
        cell_with_fill.fill = fill_pattern

        year_header_cell.font = font
        cell_with_fill.font = font
        cell_with_fill.border = border
        cell_with_fill.alignment = center_bottom
        cell_with_fill.value = month

        cell_with_fill = ws.cell(
            row=date_header_row + 1, column=date_values_offset + current_date_cell
        )
        cell_with_fill.fill = fill_pattern
        cell_with_fill.font = font
        cell_with_fill.border = border
        cell_with_fill.alignment = center_bottom
        cell_with_fill.value = f"{date_values_offset + current_date_cell -1}"

        value_cell = ws.cell(
            row=current_row, column=date_values_offset + current_date_cell
        )
        value_cell.border = border
        value_cell.value = value
        return ws

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_06"""

        workbook = DF06Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        doc_name = ""
        source_department = ""
        if df_data.row_df_data.df_plan_info:
            if (
                df_data.row_df_data.df_plan_info.description
                and df_data.row_df_data.plan_type
            ):
                doc_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.plan_type}"
            source_department = df_data.row_df_data.df_plan_info.source_department

        active_worksheet["D3"].value = doc_name
        updated_at = convert_date(df_data.row_df_data.df_created.date())
        current_year = datetime.now().year
        active_worksheet["D4"].value = f"{active_worksheet['D4'].value} {updated_at}"
        active_worksheet[
            "D5"
        ].value = f"{active_worksheet['D5'].value} {current_year}-{current_year+2}"

        active_worksheet[
            "D6"
        ].value = f"{active_worksheet['D6'].value} {source_department}"

        queryset = self.get_queryset(
            uow_manager, DFType.DF_06.value, df_uuid, df_plan_type
        )
        year_header_row = 9
        date_header_row = 10

        start_row = 11
        current_row = start_row

        last_row = -1
        date_values_offset = 11

        idx = 0
        min_year = 3000
        max_year = 0

        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        left_bottom = Alignment(horizontal="left", vertical="bottom")

        _column_min = 2
        _column_max = 0

        for item in queryset:
            if last_row != item.row_id:
                if last_row != -1:
                    self._complete_row(
                        active_worksheet, current_row, _column_min, _column_max
                    )
                last_row = item.row_id
                current_row += 1
                current_date_cell = 0
                idx += 1

            try:
                value = round(float(item.value), 2)
            except Exception:
                value = item.value

            if date_value := self._parse_column_for_date_value(item):
                month = date_value[0].capitalize()
                year = int(date_value[1])
                min_year = min(year, min_year)
                max_year = max(year, max_year)

                active_worksheet = self._draw_date_cell(
                    ws=active_worksheet,
                    month=month,
                    year=year,
                    min_year=min_year,
                    max_year=max_year,
                    value=value,
                    current_row=current_row,
                    date_header_row=date_header_row,
                    year_header_row=year_header_row,
                    date_values_offset=date_values_offset,
                    border=border,
                    current_date_cell=current_date_cell,
                )

                _column_max = max(current_date_cell + date_values_offset, _column_max)

                continue

            column = self._get_column_position(item)
            if not column:
                continue

            cell = active_worksheet.cell(row=current_row, column=column)
            cell.border = border
            cell.alignment = left_bottom
            cell.value = item.value

            idx_cell = active_worksheet.cell(row=current_row, column=2)
            idx_cell.alignment = left_bottom
            idx_cell.value = idx

        self._draw_year_cell(
            active_worksheet,
            year_header_row,
            date_values_offset,
            min_year,
            max_year,
        )
        if current_row > start_row:
            self._complete_row(active_worksheet, current_row, _column_min, _column_max)

        return workbook


class ExportDF07(ExportDF06):
    """
    Класс для выгрузки ДФ07
    """

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_07"""

        workbook = DF07Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        doc_name = ""
        source_department = ""
        if df_data.row_df_data.df_plan_info:
            if (
                df_data.row_df_data.df_plan_info.description
                and df_data.row_df_data.plan_type
            ):
                doc_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.plan_type}"
            source_department = df_data.row_df_data.df_plan_info.source_department

        active_worksheet["D3"].value = doc_name
        updated_at = convert_date(df_data.row_df_data.df_created.date())
        current_year = datetime.now().year
        active_worksheet["D4"].value = f"{active_worksheet['D4'].value} {updated_at}"
        active_worksheet[
            "D5"
        ].value = f"{active_worksheet['D5'].value} {current_year}-{current_year+2}"

        active_worksheet[
            "D6"
        ].value = f"{active_worksheet['D6'].value} {source_department}"

        queryset = self.get_queryset(
            uow_manager, DFType.DF_07.value, df_uuid, df_plan_type
        )
        year_header_row = 9
        date_header_row = 10

        start_row = 11
        current_row = start_row

        last_row = -1
        date_values_offset = 11
        current_date_cell = 0

        idx = 0
        min_year = 3000
        max_year = 0

        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        left_bottom = Alignment(horizontal="left", vertical="bottom")

        _column_min = 2
        _column_max = 0

        for item in queryset:
            if last_row != item.row_id:
                if last_row != -1:
                    self._complete_row(
                        active_worksheet, current_row, _column_min, _column_max
                    )
                last_row = item.row_id
                current_row += 1
                current_date_cell = 0
                idx += 1

            try:
                value = round(float(item.value), 2)
            except Exception:
                value = item.value

            if date_value := self._parse_column_for_date_value(item):
                month = date_value[0].capitalize()
                year = int(date_value[1])
                min_year = min(year, min_year)
                max_year = max(year, max_year)

                active_worksheet = self._draw_date_cell(
                    ws=active_worksheet,
                    month=month,
                    year=year,
                    min_year=min_year,
                    max_year=max_year,
                    value=value,
                    current_row=current_row,
                    date_header_row=date_header_row,
                    year_header_row=year_header_row,
                    date_values_offset=date_values_offset,
                    border=border,
                    current_date_cell=current_date_cell,
                )

                _column_max = max(current_date_cell + date_values_offset, _column_max)

                continue

            column = self._get_column_position(item)
            if not column:
                continue

            cell = active_worksheet.cell(row=current_row, column=column)
            cell.border = border
            cell.alignment = left_bottom
            cell.value = item.value

            idx_cell = active_worksheet.cell(row=current_row, column=2)
            idx_cell.alignment = left_bottom
            idx_cell.value = idx

        self._draw_year_cell(
            active_worksheet,
            year_header_row,
            date_values_offset,
            min_year,
            max_year,
        )
        if current_row > start_row:
            self._complete_row(active_worksheet, current_row, _column_min, _column_max)

        return workbook


class ExportDF08(ExportDF06):
    """
    Класс для выгрузки ДФ08
    """

    def _get_column_position(self, for_item: DFReportData) -> int:
        cell_by_title = {
            "наименование показателя": 3,
            "продукт": 4,
            "месторождение": 5,
            "участок недр": 6,
            "скважина": 7,
            "куст": 8,
            "обьект сбора и подготовки (упнднс)": 9,
            "объект подготовки": 10,
        }
        return cell_by_title.get(for_item.description.lower(), None)

    def _write_data_in_excel(
        self,
        uow_manager: SyncUnitOfWork,
        df_data: DFCatalog,
    ) -> Workbook:
        """Выгрузка ДФ_08"""

        workbook = DF08Template()
        active_worksheet = workbook.active

        if not df_data.row_df_data:
            return workbook

        df_plan_type = df_data.row_df_data.plan_type
        df_uuid = df_data.row_df_data.uuid

        doc_name = ""
        source_department = ""
        if df_data.row_df_data.df_plan_info:
            if (
                df_data.row_df_data.df_plan_info.description
                and df_data.row_df_data.plan_type
            ):
                doc_name = f"{df_data.row_df_data.df_plan_info.description}_{df_data.row_df_data.plan_type}"
            source_department = df_data.row_df_data.df_plan_info.source_department

        active_worksheet["D3"].value = doc_name
        updated_at = convert_date(df_data.row_df_data.df_created.date())
        current_year = datetime.now().year
        active_worksheet["D4"].value = f"{active_worksheet['D4'].value} {updated_at}"
        active_worksheet[
            "D5"
        ].value = f"{active_worksheet['D5'].value} {current_year}-{current_year+2}"

        active_worksheet[
            "D6"
        ].value = f"{active_worksheet['D6'].value} {source_department}"

        queryset = self.get_queryset(
            uow_manager, DFType.DF_08.value, df_uuid, df_plan_type
        )
        year_header_row = 9
        date_header_row = 10

        start_row = 11
        current_row = start_row

        last_row = -1
        date_values_offset = 11
        current_date_cell = 0

        idx = 0
        min_year = 3000
        max_year = 0

        thin = Side(border_style="thin", color="000000")
        border = Border(top=thin, left=thin, right=thin, bottom=thin)
        left_bottom = Alignment(horizontal="left", vertical="bottom")

        _column_min = 2
        _column_max = 0

        for item in queryset:
            if last_row != item.row_id:
                if last_row != -1:
                    self._complete_row(
                        active_worksheet, current_row, _column_min, _column_max
                    )
                last_row = item.row_id
                current_row += 1
                current_date_cell = 0
                idx += 1

            try:
                value = round(float(item.value), 2)
            except Exception:
                value = item.value

            if date_value := self._parse_column_for_date_value(item):
                month = date_value[0].capitalize()
                year = int(date_value[1])
                min_year = min(year, min_year)
                max_year = max(year, max_year)

                active_worksheet = self._draw_date_cell(
                    ws=active_worksheet,
                    month=month,
                    year=year,
                    min_year=min_year,
                    max_year=max_year,
                    value=value,
                    current_row=current_row,
                    date_header_row=date_header_row,
                    year_header_row=year_header_row,
                    date_values_offset=date_values_offset,
                    border=border,
                    current_date_cell=current_date_cell,
                )

                _column_max = max(current_date_cell + date_values_offset, _column_max)

                continue

            column = self._get_column_position(item)
            if not column:
                continue

            cell = active_worksheet.cell(row=current_row, column=column)
            cell.border = border
            cell.alignment = left_bottom
            cell.value = item.value

            idx_cell = active_worksheet.cell(row=current_row, column=2)
            idx_cell.alignment = left_bottom
            idx_cell.value = idx

        self._draw_year_cell(
            active_worksheet,
            year_header_row,
            date_values_offset,
            min_year,
            max_year,
        )
        if current_row > start_row:
            self._complete_row(active_worksheet, current_row, _column_min, _column_max)

        return workbook
