from typing import Sequence

from sqlalchemy import and_
from sqlalchemy import select
from sqlalchemy.engine import Row
from sqlalchemy.orm import Session

from exceptions.api import InvalidField
from mdm.models import MDMGanttTree
from schemas.gant import GantListResponse
from schemas.gant import GantListWithMetadata


class GanttAnalysis:
    """
    Класс получения данных для создания постинвест анализа по двум версиям мониторинга
    """

    session: Session

    def __init__(
        self,
        session: Session,
        operation_id: int | None,
        monitoring_source: str | None,
        monitoring_target: str | None,
    ):
        self.session = session
        self.operation_id = operation_id
        self.monitoring_source = monitoring_source
        self.monitoring_target = monitoring_target

    def get_gantt_analysis(
        self,
    ) -> GantListWithMetadata | GantListResponse:
        """
        Постинвест анализ Ганта для двух версий мониторинга.
        :return:
        """
        stmt = select(
            MDMGanttTree.id,
            MDMGanttTree.parent_id,
            MDMGanttTree.started_plan,
            MDMGanttTree.finished_plan,
            MDMGanttTree.started_fact,
            MDMGanttTree.finished_fact,
            MDMGanttTree.level,
            MDMGanttTree.project_code,
            MDMGanttTree.mvz_code,
            MDMGanttTree.monitoring,
            MDMGanttTree.operation_name,
            MDMGanttTree.started_predict,
            MDMGanttTree.finished_predict,
            MDMGanttTree.is_key_milestone,
            MDMGanttTree.is_control_milestone,
            MDMGanttTree.start_period,
        )

        gant_api_data = []
        self.validate_source_data()

        parent_ids = self.get_parent_ids(stmt)

        children = self.get_children(stmt, parent_ids)
        gant_api_data.extend(children)

        return GantListWithMetadata(
            gantt_items=gant_api_data,
            metadata={
                "source_monitoring": self.monitoring_source,
                "target_monitoring": self.monitoring_target,
            },
        )

    def get_parent_ids(self, stmt: select) -> Sequence[Row]:
        """
        Получаем список id родительских элементов для операции для всех версий мониторинга.
        :param stmt:
        :return:
        """
        source_row = stmt.where(
            MDMGanttTree.id == self.operation_id,
        )
        source_project_code_row = self.session.execute(source_row).one_or_none()
        source_project_code = source_project_code_row[7]
        source_mvz_code = source_project_code_row[8]
        operation_name = source_project_code_row[10]

        parent_rows = stmt.where(
            and_(
                MDMGanttTree.project_code == source_project_code,
                MDMGanttTree.mvz_code == source_mvz_code,
                MDMGanttTree.operation_name == operation_name,
            )
        )
        parent_result = self.session.execute(parent_rows).all()
        parent_ids = [row[0] for row in parent_result]
        parent_moni_versions = [row[9] for row in parent_result]

        if self.monitoring_target is None:
            self.get_last_monitoring_version(parent_moni_versions)
        return parent_ids

    def get_children(self, stmt: select, parent_ids: Sequence[Row]):
        """
        Получаем список дочерних элементов для операции для всех версий мониторинга.
        :param stmt:
        :param parent_ids:
        :return:
        """
        children_query = stmt.where(
            and_(
                MDMGanttTree.parent_id.in_(parent_ids),
            )
        ).order_by(MDMGanttTree.parent_id)
        children_rows = self.session.execute(children_query).all()

        result = []
        source_children = [
            row for row in children_rows if row[9] == self.monitoring_source
        ]
        target_children = [
            row for row in children_rows if row[9] == self.monitoring_target
        ]
        result.extend(source_children)

        for source in source_children:
            for target in target_children:
                if (
                    source[7] == target[7]
                    and source[8] == target[8]
                    and source[10] == target[10]
                ):
                    is_deviations = self.is_dates_deviations(source, target)
                    if is_deviations:
                        result.append(target)

        return result

    def validate_source_data(self):
        """
        Валидация исходных данных.
        :return:
        """
        ids_query = select(MDMGanttTree.id).distinct()
        ids_result = self.session.execute(ids_query).scalars().all()

        if self.operation_id not in ids_result:
            raise InvalidField

    def get_last_monitoring_version(self, versions: Sequence[Row]) -> None:
        """
        Получаем последнюю версию мониторинга, если не была передана версия для сравнения.
        :return:
        """
        max_version = int(
            max([version.split("-")[-1] for version in versions if "-" in version])
        )
        self.monitoring_target = [
            version for version in versions if str(max_version) in version
        ][0]

    @staticmethod
    def is_dates_deviations(source: Sequence[Row], target: Sequence[Row]) -> bool:
        """
        Сравниваем даты started_plan и started_fact и finished_plan и finished_fact между двумя версиями мониторинга.
        Возвращаем True если есть отклонения.

        :return:
        """
        if source[2] != target[4] or source[3] != target[5]:
            return True
