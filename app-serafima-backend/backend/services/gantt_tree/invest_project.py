from typing import Sequence

from sqlalchemy import select

from database import SyncSessionFactory
from database.unit_of_work import SyncUnitOfWork
from database.unit_of_work import SyncUnitOfWorkManager
from mdm.models import MDMGanttTree
from services.gantt_tree.base import BaseGanttTreeCreator


class InvestProjectTreeCreator(BaseGanttTreeCreator):
    def __init__(
        self,
        invest_project_id: int = None,
        invest_project_name: str = None,
        *args,
        **kwargs
    ):
        super().__init__(*args, **kwargs)
        self.invest_project_name = invest_project_name
        self.invest_project_id = invest_project_id

    def create(self) -> list[MDMGanttTree]:
        """Создать дерево Ганта по данным инвестиционного проекта."""
        level_1_nodes = []

        if self.invest_project_name:
            level_1_nodes = self._get_level_1_by_invest_project_name(
                self.invest_project_name
            )
        elif self.invest_project_id:
            level_1_nodes = self._get_level_1_by_invest_project_id(
                self.invest_project_id
            )

        tree = []
        for level_1_node in level_1_nodes:
            subtree = self._get_subtree_for_node(root_node=level_1_node)
            tree.extend(subtree)

        return tree

    def _get_level_1_by_invest_project_name(
        self, invest_project_name: str
    ) -> Sequence[MDMGanttTree]:
        """Получить узлы первого уровня по названию инвестиционного проекта."""

        invest_project_name = invest_project_name.strip(" ")

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.operation_name == invest_project_name,
            MDMGanttTree.level == 1,
            MDMGanttTree.started_plan.isnot(None),
        )
        if self.monitoring is not None:
            stmt = stmt.where(MDMGanttTree.monitoring == self.monitoring)

        level_1_nodes = self.ods_session.scalars(stmt).all()
        return level_1_nodes

    def _get_level_1_by_invest_project_id(
        self, invest_project_id: int
    ) -> Sequence[MDMGanttTree]:
        """Получить узлы первого уровня по ID и МВЗ коду инвестиционного проекта."""

        with SyncSessionFactory() as session:
            uow = SyncUnitOfWork(session)
            uow_manager = SyncUnitOfWorkManager(uow)
            with uow_manager as db:
                invest_project = db.invest_projects.get_by_id(
                    invest_project_id, raise_exc=True
                )

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.mvz_code == invest_project.mvz_code,
            MDMGanttTree.level == 1,
            MDMGanttTree.started_plan.isnot(None),
        )
        if self.monitoring is not None:
            stmt = stmt.where(MDMGanttTree.monitoring == self.monitoring)

        level_1_nodes = self.ods_session.scalars(stmt).all()
        return level_1_nodes
