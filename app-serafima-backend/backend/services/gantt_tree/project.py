from typing import Sequence

from sqlalchemy import select

from mdm.models import MDMGanttTree
from services.gantt_tree.base import BaseGanttTreeCreator


class ProjectTreeCreator(BaseGanttTreeCreator):
    def __init__(self, project_code: str, mvz_code: str, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.project_code = project_code
        self.mvz_code = mvz_code

    def create(self) -> list[MDMGanttTree]:
        """Создать дерево Ганта по проектному коду и мвз коду проекта."""

        level_2_nodes = self._get_level_2_by_codes(
            project_code=self.project_code, mvz_code=self.mvz_code
        )
        level_1_nodes = self._get_level_1_by_level_2(level_2_nodes)

        tree = []
        for level_2_node in level_2_nodes:
            subtree = self._get_subtree_for_node(root_node=level_2_node)
            tree.extend(subtree)

        return [*level_1_nodes, *tree]

    def _get_level_1_by_level_2(
        self, level_2_objs: Sequence[MDMGanttTree]
    ) -> Sequence[MDMGanttTree]:
        """Получить узлы первого уровня по узлам второго уровня."""

        level_2_parent_ids = [obj.parent_id for obj in level_2_objs]

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.id.in_(level_2_parent_ids),
            MDMGanttTree.started_plan.isnot(None),
        )

        level_1_nodes = self.ods_session.scalars(stmt).all()
        return level_1_nodes

    def _get_level_2_by_codes(
        self, project_code: str, mvz_code: str
    ) -> Sequence[MDMGanttTree]:
        """Получить узлы второго уровня по проектному коду и мвз коду."""

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.project_code == project_code,
            MDMGanttTree.mvz_code == mvz_code,
            MDMGanttTree.started_plan.isnot(None),
            MDMGanttTree.level == 2,
        )
        if self.monitoring is not None:
            stmt = stmt.where(MDMGanttTree.monitoring == self.monitoring)

        level_2_nodes = self.ods_session.scalars(stmt).all()
        return level_2_nodes
