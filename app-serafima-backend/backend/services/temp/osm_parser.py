from openpyxl import worksheet

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import OilStockMovementDataError
from schemas.temp.oil_stock_movement import OilStockMovementFromFileResponse
from schemas.temp.oil_stock_movement import OilStockMovementUpsert
from shared.excel_templates.templates import OSMDataTemplate


class ImportOSMDataFromExcel:
    """
    Загрузка временных данных Движения запасов по месяцам из Excel-файла
    """

    @staticmethod
    def _save_data_to_db(
        uow_manager: SyncUnitOfWorkManager,
        osm_list: list[OilStockMovementUpsert],
        user_id: int,
    ) -> int:
        with uow_manager as uow:
            records_count = uow.osm_data.upsert(osm_list, user_id)
            return records_count

    @staticmethod
    def _check_headers(header_row, ws: worksheet) -> worksheet:
        headers = ["дата", "_", "p1", "p2", "p3", "p4", "сумма"]

        for cell, header in enumerate(headers, 1):
            if cell == 2:
                continue
            cell_value = str(ws.cell(row=header_row, column=cell).value).lower()
            if cell_value != header:
                raise OilStockMovementDataError(
                    f"На строке {header_row} нет заголовка '{header}'!"
                )

        return ws

    def _read_data_from_excel(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        category: str,
    ) -> list[OilStockMovementUpsert]:
        ip_row = 1
        ip_column = 1
        header_row = 2
        start_data_row = 3
        start_data_column = 1

        result = []
        to_parse = OSMDataTemplate
        to_parse.from_file = from_file
        workbook = to_parse()
        ws = workbook.active
        current_row = ip_row
        try:
            with uow_manager as uow:
                investment_project_name = ws.cell(row=ip_row, column=ip_column).value
                project = uow.invest_projects.get_by_name(investment_project_name)
                uow.osm_data.delete_by_category_invest_project(category, project.id)
                if not project:
                    raise OilStockMovementDataError(
                        f"Ошибка в названии инвест. проекта: {investment_project_name}!"
                    )
                current_row = header_row
                ws = self._check_headers(header_row, ws)

                current_row = start_data_row
                while True:
                    action_date = ws.cell(
                        row=current_row, column=start_data_column
                    ).value
                    data_type = ws.cell(
                        row=current_row, column=start_data_column + 1
                    ).value
                    p1 = ws.cell(row=current_row, column=start_data_column + 2).value
                    p2 = ws.cell(row=current_row, column=start_data_column + 3).value
                    p3 = ws.cell(row=current_row, column=start_data_column + 4).value
                    p4 = ws.cell(row=current_row, column=start_data_column + 5).value
                    summ = ws.cell(row=current_row, column=start_data_column + 6).value
                    if all(
                        [
                            value is None
                            for value in [
                                action_date,
                                data_type,
                                p1,
                                p2,
                                p3,
                                p4,
                                summ,
                            ]
                        ]
                    ):
                        break

                    osm_data = OilStockMovementUpsert(
                        action_date=action_date.date(),
                        data_type=data_type.lower().capitalize(),
                        p1=p1,
                        p2=p2,
                        p3=p3,
                        p4=p4,
                        summ=summ,
                        investment_project=project,
                        category=category,
                    )
                    current_row += 1
                    result.append(osm_data)
        except Exception as exc:
            raise OilStockMovementDataError(f"Строка {current_row} - {str(exc)}")

        return result

    def parse_data(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        category: str,
        user_id: int,
    ) -> OilStockMovementFromFileResponse:
        osm_list = self._read_data_from_excel(uow_manager, from_file, category)
        records_count = self._save_data_to_db(uow_manager, osm_list, user_id)
        result = OilStockMovementFromFileResponse()
        result.message = result.message % records_count
        return result
