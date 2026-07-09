from dataclasses import dataclass

from loguru import logger
from sqlalchemy.orm import session

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import MonitoringCatalogDataError
from mdm.dals.ods import OdsDAL
from schemas.temp.factor_analysis import FactorAnalysisDTO

INVESTMENT_PROJECTS_DICT = {
    "Аянский (Западный) ЛУ": "Развитие Аянского (Западного) УН",
    "Аянский участок": "Развитие Аянского УН",
    "Аянское месторождение участок": "Развитие Аянского УН",
    "Большетирский участок": "Развитие Большетирского НМ",
    "Большетирский": "Развитие Большетирского НМ",
    "Ичединское": "Развитие Верхнетирского УН",
    "Верхнетирский": "Развитие Верхнетирского УН",
    "Ичединский участок": "Развитие Верхнетирского УН",
    "Даниловское": "Развитие Даниловского УН",
    "Даниловский участок": "Развитие Даниловского УН",
    "Западно-Аянское": "Развитие Западно-Аянского УН",
    "Западно-Ярактинский ": "Развитие Западно-Ярактинского УН",
    "Иктехское нефтегазоконденсатное месторождение": "Развитие Иктехского УН",
    "Кийский": "Развитие Кийского УН",
    "Кийский ": "Развитие Кийского УН",
    "Марковское": "Развитие Марковского УН",
    "Марковское месторождение участок": "Развитие Марковского УН",
    "Мирнинский участок": "Развитие Мирнинского УН",
    "Мирнинское нефтегазовое месторождение": "Развитие Мирнинского УН",
    "Маччобинское": "Развитие Мирнинского УН",
    "Токминское": "Развитие Токминского УН",
    "Ярактинское месторождение участок": "Развитие Ярактинского месторождения УН",
    "Ярактинское": "Развитие Ярактинского УН",
    "Ярактинский участок": "Развитие Ярактинского УН",
}


@dataclass
class DownloadFactorAnalysis:
    uow_manager: SyncUnitOfWorkManager
    ods_session: session

    def __call__(self):
        factor_analysis_data = self._get_rows()
        investment_projects = self._get_investment_projects(factor_analysis_data)
        monitoring_ids = self._get_monitoring_ids(factor_analysis_data)
        pydantic_objs = self._get_pydantic_obj(
            factor_analysis_data, investment_projects, monitoring_ids
        )

        with self.uow_manager as uow:
            uow.factor_analysis.bulk_create_factor_analysis_data(pydantic_objs)

    def _get_rows(self):
        with self.ods_session as ods_session:
            try:
                factor_analysis_dal = OdsDAL(ods_session)
                factor_analysis_data = factor_analysis_dal.get_factor_analysis_data()
            except Exception as e:
                logger.error(f"Ошибка получения данных из ФД: {e}")
        return factor_analysis_data

    def _get_investment_projects(self, factor_analysis_data: list) -> dict:
        with self.uow_manager as uow:
            investment_projects_from_ods = set(
                [i.field_name for i in factor_analysis_data]
            )
            investment_projects = {
                invest_proj: uow.invest_projects.get_by_name(
                    INVESTMENT_PROJECTS_DICT.get(invest_proj)
                )
                if INVESTMENT_PROJECTS_DICT.get(invest_proj)
                else None
                for invest_proj in investment_projects_from_ods
            }
        return investment_projects

    @staticmethod
    def _get_pydantic_obj(
        factor_analysis_data: list, investment_projects: dict, monitoring_ids: dict
    ) -> list:
        pydantic_objs = []
        for fa in factor_analysis_data:
            converted_date = fa.value_date.strftime("%Y-%m-%d")
            pydantic_objs.append(
                FactorAnalysisDTO(
                    field=fa.field_name,
                    parameter=fa.param_name,
                    value_date=fa.value_date,
                    calculation_result=int(fa.value),
                    comment_calc=fa.comment_calc,
                    investment_project_id=investment_projects.get(fa.field_name).id
                    if investment_projects.get(fa.field_name)
                    else None,
                    metric=fa.metric,
                    monitoring_id=monitoring_ids.get(converted_date),
                )
            )
        return pydantic_objs

    def _get_monitoring_ids(self, factor_analysis_data: list):
        dates = list(set([i.value_date for i in factor_analysis_data]))
        monitoring_full_names = self._construct_monitoring_full_name(dates)

        with self.uow_manager as uow:
            monitoring_ids = {}
            for date in dates:
                date = date.strftime("%Y-%m-%d")
                try:
                    monitoring_ids[date] = uow.monitoring_catalog.get_by_name(
                        monitoring_full_names.get(date)
                    ).id
                except MonitoringCatalogDataError:
                    monitoring_ids[date] = None
        return monitoring_ids

    @staticmethod
    def _construct_monitoring_full_name(dates: list):
        monitoring_full_names = {}
        for date in dates:
            date = date.strftime("%Y-%m-%d")
            monitoring_full_names[
                date
            ] = f"{date.split('-')[0]} ТМ-{date.split('-')[1]}"
        return monitoring_full_names
