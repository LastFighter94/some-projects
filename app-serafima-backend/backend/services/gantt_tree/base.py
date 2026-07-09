import itertools
from abc import ABC
from abc import abstractmethod
from typing import Sequence

from sqlalchemy import select
from sqlalchemy.orm import Session

from mdm.models import MDMGanttTree


DEFAULT_MAX_LEVEL = 10


class BaseGanttTreeCreator(ABC):
    def __init__(
        self,
        ods_session: Session,
        monitoring: str | None = None,
        max_level: int | None = None,
    ):
        self.ods_session = ods_session
        self.monitoring = monitoring
        self.max_level = max_level or DEFAULT_MAX_LEVEL

    @abstractmethod
    def create(self) -> list[MDMGanttTree]:
        """Создать дерево."""

    def _get_subtree_for_node(self, root_node: MDMGanttTree):
        """
        Получить поддерево для узла вместе с этим узлом (корневым для этого поддерева).
        """

        nodes_by_levels = []
        current_level_nodes = [root_node]

        for level in range(root_node.level + 1, self.max_level + 1):
            current_level_nodes = self._get_child_level(
                level, parent_level_nodes=current_level_nodes
            )
            if not current_level_nodes:
                break

            nodes_by_levels.append(current_level_nodes)

        subtree = [root_node, *itertools.chain(*nodes_by_levels)]
        return subtree

    def _get_child_level(
        self, level: int, parent_level_nodes: Sequence[MDMGanttTree]
    ) -> Sequence[MDMGanttTree]:
        """Получить узлы дочернего уровня."""

        parent_level_ids = [node.id for node in parent_level_nodes]

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.parent_id.in_(parent_level_ids),
            MDMGanttTree.level == level,
            MDMGanttTree.started_plan.isnot(None),
        )

        child_level_nodes = self.ods_session.scalars(stmt).all()
        return child_level_nodes
