import numpy as np
import pandas as pd

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import GRRDataError
from exceptions.api import MonitoringCatalogDataError
from schemas.temp.grr import GRRCreate
from schemas.temp.grr import GRRFromFileResponse
from schemas.temp.grr import GRRSeasonCreate
from schemas.temp.grr import GRRStatusCreate
from schemas.temp.grr import GRRWorkNameCreate
from schemas.temp.grr import GRRWorkTypeCreate
from services.auth_tokens import AuthUser


INVESTMENT_PROJECTS_DICT = {
    "Кийский": "Развитие Кийского УН",
    "Большетирский": "Развитие Большетирского УН",
    "Верхнетирский": "Развитие Верхнетирского УН",
    "Даниловский": "Развитие Даниловского УН",
    "Аянский": "Развитие Аянского УН",
    "Иктехский": "Развитие Иктехского УН",
    "Марковское месторождение": "Развитие Марковского УН",
    "Мирнинский": "Развитие Мирнинского УН",
    "Западно-Ярактинский": "Развитие Западно-Ярактинского УН",
    "Аянский (Западный)": "Развитие Аянского (Западного) УН",
    "Ярактинское месторождение": "Развитие Ярактинского УН",
}


class ImportGRRDataFromExcel:
    """
    Загрузка временных данных ГРР из Excel-файла
    """

    def parse_data(
        self,
        uow_manager: SyncUnitOfWorkManager,
        from_file: str,
        monitoring_name: str,
        created_by: AuthUser,
    ) -> GRRFromFileResponse:
        result = GRRFromFileResponse(uploaded={}, not_uploaded={}, monitoring="")
        to_create_list = []
        unknown_clusters = set()
        unknown_inv_projects = set()
        inv_project_ids = set()
        uniq_work_name = {}
        columns_list = list(GRRCreate.model_fields.keys())
        try:
            with uow_manager as uow:
                monitoring = uow.monitoring_catalog.get_by_name(monitoring_name)
                user = uow.users.get_by_work_email(created_by.work_email)

                to_parse = pd.ExcelFile(from_file)
                df: pd.DataFrame = to_parse.parse()
                df = df.drop(0)
                df = df.rename(
                    columns={
                        "План": "План_старт",
                        "Факт": "Факт_старт",
                        "Unnamed: 10": "План_стоп",
                        "Unnamed: 12": "Факт_стоп",
                    }
                )
                df = df[df["кластер"].notna()]
                temp_cols = df.columns.tolist()
                last_column = temp_cols[-1]
                new_cols = temp_cols[0:13] + [last_column] + temp_cols[13:-1]
                df = df[new_cols]

                columns = new_cols[0:14]
                years = new_cols[14:]

                df = pd.melt(df, id_vars=columns, value_vars=years, var_name="year")
                df[columns_list[-4]] = None
                df[columns_list[-3]] = None
                df[columns_list[-2]] = None
                df[columns_list[-1]] = None

                df.columns = columns_list
                df = df.map(
                    lambda x: x.strip().replace("  ", " ") if isinstance(x, str) else x
                )
                df = df.replace({pd.NaT: None, np.nan: None})

                for row in df.to_dict("records"):
                    parse_name = INVESTMENT_PROJECTS_DICT.get(row["subsoil_area"], None)
                    inv_project = uow.invest_projects.get_by_name(
                        parse_name, raise_exc=False
                    )
                    if not inv_project:
                        unknown_inv_projects.add(row["subsoil_area"])
                        continue
                    row["investment_project_id"] = inv_project.id

                    cluster = uow.clusters.get_by_name(row["cluster_id"])
                    if not cluster:
                        unknown_clusters.add(row["cluster_id"])
                        continue
                    row["cluster_id"] = cluster.id

                    seson = uow.grr_data.get_or_create_grr_season(
                        GRRSeasonCreate(name=row["season_id"])
                    )
                    row["season_id"] = seson.id

                    work_type = uow.grr_data.get_or_create_grr_work_type(
                        GRRWorkTypeCreate(name=row["work_type_id"])
                    )
                    row["work_type_id"] = work_type.id

                    work_name = uow.grr_data.get_or_create_grr_work_name(
                        GRRWorkNameCreate(name=row["work_name_id"])
                    )
                    row["work_name_id"] = work_name.id

                    status = uow.grr_data.get_or_create_grr_status(
                        GRRStatusCreate(name=row["status_id"])
                    )
                    row["status_id"] = status.id if status else None

                    row["monitoring_id"] = monitoring.id
                    row["created_by_id"] = user.id

                    if not uniq_work_name.get(inv_project.name):
                        uniq_work_name[inv_project.name] = set()
                    uniq_work_name[inv_project.name].add(work_name.name)

                    inv_project_ids.add(inv_project.id)

                    to_create_list.append(GRRCreate(**row))

                uow.grr_data.create_grr(
                    to_create_list, list(inv_project_ids), monitoring.id
                )
        except MonitoringCatalogDataError:
            raise
        except Exception as exc:
            raise GRRDataError(str(exc))
        result.uploaded = {}
        result.not_uploaded = {}
        result.monitoring = monitoring_name
        for key, value in uniq_work_name.items():
            result.uploaded[key] = len(value)
        result.not_uploaded["invest_projects"] = (
            str(unknown_inv_projects) if unknown_inv_projects else None
        )
        result.not_uploaded["clusters"] = (
            str(unknown_clusters) if unknown_clusters else None
        )
        return result
