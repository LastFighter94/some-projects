import pandas as pd
from loguru import logger

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import OPKVDataError
from schemas.temp.opkv_info import OPKVFromFileResponse
from schemas.temp.opkv_info import OPKVUpsert


subsoil_area_mapping = {
    "ЯНГКМ": "Ярактинский УН",
    "МачНГКМ": "Мирный УН",
    "МирНГКМ": "Мирный УН",
    "ИНМ": "Западно-Ярактинский УН",
    "ЗЯНГКМ": "Западно-Ярактинский УН",
    "БТ НМ": "Большетирский",
    "Аянский УН": "Аянский УН",
    "Аян Запад ЛУ": "Аянский (Западный) УН",
    "ЗАНГКМ": "Аянский (Западный) УН",
    "ДНГКМ": "Даниловский УН",
    "Кийский УН": "Кийский УН",
    "МНГКМ": "Марковский УН",
}


class ImportOPKVDataFromExcel:
    """
    Загрузка временных данных для графиков финансирования CAPEX из Excel-файла
    """

    @staticmethod
    def _save_data_to_db(
        uow_manager: SyncUnitOfWorkManager, opkv_list: list[OPKVUpsert]
    ) -> int:
        with uow_manager as uow:
            records_count = uow.opkv_data.upsert(opkv_list, remove_old_data=True)
            return records_count

    def _read_data_from_excel(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
    ) -> list[OPKVUpsert]:
        result = []
        unknown_clusters = set()

        columns = list(OPKVUpsert.model_fields.keys())
        drop_columns = [
            "по стоимости",
            "по объему",
            "по бюджету ВСЕГО",
            "в т.ч. За отчетный месяц",
            "в т. Нарастающим итогом факт",
            "в т.ч. По году",
        ]
        to_parse = pd.ExcelFile(from_file)
        try:
            with uow_manager as uow:
                df_data: pd.DataFrame = to_parse.parse(skiprows=2)
                df_data = df_data.drop(columns=drop_columns)
                df_data["investment_project_id"] = None
                df_data.columns = columns
                df_data = df_data.applymap(
                    lambda x: x.strip() if isinstance(x, str) else x
                )
                date_columns = [
                    "smr_start_plan",
                    "smr_start_fact",
                    "smr_end_plan",
                    "smr_end_fact",
                    "ko_transition_plan",
                    "ko_transition_fact",
                    "date_tech_start",
                    "date_deviation",
                    "acts_dt",
                ]
                df_data[date_columns] = df_data[date_columns].apply(
                    pd.to_datetime, errors="coerce", format="%d.%m.%Y"
                )
                df_data.replace({pd.NaT: None}, inplace=True)
                df_data["affect_is"] = (
                    df_data["affect_is"]
                    .replace({"влияет": True, "не влияет": False})
                    .fillna(False)
                )

                for row in df_data.to_dict("records"):
                    inv_project_name = subsoil_area_mapping.get(row["subsoil_area"])
                    row["investment_project_id"] = None
                    if inv_project_name:
                        inv_project = uow.invest_projects.get_by_name(
                            inv_project_name, raise_exc=False
                        )
                        row["investment_project_id"] = (
                            inv_project.id if inv_project else None
                        )
                    cluster_name = row["cluster_id"]
                    if cluster_name:
                        cluster = uow.clusters.get_by_name(cluster_name)
                        if cluster:
                            row["cluster_id"] = cluster.id
                            result.append(OPKVUpsert(**row))
                            continue
                        unknown_clusters.add(cluster_name)
        except Exception as exc:
            raise OPKVDataError(str(exc))
        if unknown_clusters:
            logger.warning(
                f"Отсутствуют кластеры в справочнике OPKV: {unknown_clusters}!"
            )
        return result

    def parse_data(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
    ) -> OPKVFromFileResponse:
        opkv_list = self._read_data_from_excel(uow_manager, from_file)
        records_count = self._save_data_to_db(uow_manager, opkv_list)
        result = OPKVFromFileResponse()
        result.message = result.message % records_count
        return result
