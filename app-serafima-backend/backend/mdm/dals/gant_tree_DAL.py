from dataclasses import dataclass
from datetime import datetime
from typing import Iterable
from typing import Sequence

from sqlalchemy import select
from sqlalchemy.orm import Session

from mdm.models import MDMGanttTree


class GanttLevelQueryBuilder:
    def __init__(self, ods_session: Session):
        self.ods_session = ods_session
        self.initial_stmt = select(MDMGanttTree)
        self.stmt = self.initial_stmt

    def get_level(self, level: int) -> Sequence[MDMGanttTree]:
        self.stmt = self.stmt.where(MDMGanttTree.level == level)

        level_nodes = self.ods_session.scalars(self.stmt).all()

        self.reset()
        return level_nodes

    def reset(self) -> None:
        self.stmt = self.initial_stmt

    def with_started_plan_is_not_null(self) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.started_plan.isnot(None))

    def with_parent_id(self, parent_id: int) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.parent_id == parent_id)

    def with_parent_ids(self, parent_ids: Iterable[int]) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.parent_id.in_(parent_ids))

    def with_monitoring(self, monitoring: str) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.monitoring == monitoring)

    def with_operation_name(self, operation_name: str) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.operation_name == operation_name)

    def with_operation_names(self, operation_names: Iterable[str]) -> None:
        self.stmt = self.stmt.where(MDMGanttTree.operation_name.in_(operation_names))

    def with_operation_name_pattern(self, operation_name_pattern: str) -> None:
        self.stmt = self.stmt.where(
            MDMGanttTree.operation_name.like(operation_name_pattern)
        )


@dataclass
class SyncGanttTreeDAL:
    ods_session: Session

    def get_gant_id(
        self, project_code: str | None, mvz_code: str | None, operation_name: str
    ):
        """
        Получаем id из базы ODS
        :param project_code: Код проекта
        :param mvz_code: Код МВЗ
        :param operation_name: Название операции
        """
        stmt = select(MDMGanttTree.id).where(
            MDMGanttTree.project_code == project_code,
            MDMGanttTree.mvz_code == mvz_code,
            MDMGanttTree.operation_name == operation_name,
        )

        result = self.ods_session.execute(stmt)
        return result.scalar()

    def get_gant_obj_by_id(self, gant_id: int):
        """
        Получаем объект GantTree из базы ODS по id
        :param gant_id: Id объекта GantTree
        """
        stmt = select(MDMGanttTree).where(MDMGanttTree.id == gant_id)
        result = self.ods_session.execute(stmt)
        return result.scalar()

    def get_gant_for_deviations(self):
        cur_year = datetime.now().year
        stmt = select(
            MDMGanttTree.id,
            MDMGanttTree.project_code,
            MDMGanttTree.mvz_code,
            MDMGanttTree.operation_name,
            MDMGanttTree.started_plan,
            MDMGanttTree.finished_plan,
            MDMGanttTree.started_fact,
            MDMGanttTree.finished_fact,
            MDMGanttTree.monitoring,
            MDMGanttTree.start_period,
        ).where(MDMGanttTree.start_period == cur_year)
        result = (self.ods_session.execute(stmt)).all()
        return result
