from collections import defaultdict
from dataclasses import dataclass
from datetime import datetime

from database import SyncODSSessionFactory
from database.unit_of_work import SyncUnitOfWorkManager
from mdm.dals.gant_tree_DAL import SyncGanttTreeDAL
from schemas.deviations import DeviationDTO


@dataclass
class CheckGanttTreeDeviationsUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: SyncODSSessionFactory

    def __call__(self) -> int:
        """
        Сканирууем таблицу tree_gant на предмет отклонений в датах планирования и фактических датах.
        """
        with self.ods_session as ods_session:
            ods_dal = SyncGanttTreeDAL(ods_session)
            operations = ods_dal.get_gant_for_deviations()

        monitoring_grouped_dict = defaultdict(list)
        for operation in operations:
            key = (operation.project_code, operation.mvz_code, operation.operation_name)
            monitoring_grouped_dict[key].append(operation.monitoring)
        last_monitoring_grouped_dict = self.get_last_monitoring_versions(
            monitoring_grouped_dict
        )

        dates_grouped_dict = defaultdict(list)
        ids_grouped_dict = {}
        for operation in operations:
            key = (operation.project_code, operation.mvz_code, operation.operation_name)
            if operation.monitoring.split("-")[-1] in last_monitoring_grouped_dict[key]:
                (
                    dates_grouped_dict[key].append(
                        [
                            operation.started_fact,
                            operation.finished_fact,
                            operation.started_plan,
                            operation.finished_plan,
                        ]
                    )
                )
                ids_grouped_dict[key] = operation.id

        deviations_list = []

        dates_grouped_dict = {
            key: dates_list
            for key, dates_list in dates_grouped_dict.items()
            if len(dates_list) > 1
        }
        for key, dates_list in dates_grouped_dict.items():
            if self.check_deviations(dates_list):
                deviations_list.append(
                    DeviationDTO(
                        operation_id=ids_grouped_dict[key],
                        operation_topic=key[2],
                    )
                )

        with self.uow_manager as uow:
            uow.deviations.bulk_create_deviations(deviations_list)

    @staticmethod
    def get_last_monitoring_versions(grouped_dict: dict) -> dict:
        """
        Получаем последнюю версию мониторинга М(если нет М, ставим СД) и ТМ для каждой операции.
        """
        last_monitoring_versions = defaultdict(list)
        for key, monitoring_list in grouped_dict.items():
            try:
                last_tm = max(
                    [
                        monitoring.split("-")[-1]
                        for monitoring in monitoring_list
                        if "ТМ-" in monitoring
                    ]
                )
            except ValueError:
                continue
            last_monitoring_versions[key].append(last_tm)

            try:
                last_m = max(
                    [
                        monitoring.split("-")[-1]
                        for monitoring in monitoring_list
                        if " М-" in monitoring
                    ]
                )
            except ValueError:
                last_m = "СД"
            last_monitoring_versions[key].append(last_m)

        return last_monitoring_versions

    @staticmethod
    def check_deviations(dates_list: list) -> bool:
        """
        Проверка наличия отклонений в датах
        """
        cur_date = datetime.now().date()
        tm_start_fact, tm_finish_fact, tm_start_plan, tm_finish_plan = dates_list[0]
        m_start_fact, m_finish_fact, m_start_plan, m_finish_plan = dates_list[1]
        try:
            if (
                (m_start_plan < cur_date and tm_finish_fact is None)
                or (m_finish_plan < cur_date and tm_finish_fact is None)
                or m_start_plan < tm_start_fact
                or m_finish_plan < tm_finish_fact
            ):
                return True
        except TypeError:
            return False
