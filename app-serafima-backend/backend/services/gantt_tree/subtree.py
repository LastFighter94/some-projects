from sqlalchemy import select

from mdm.models import MDMGanttTree
from services.gantt_tree.base import BaseGanttTreeCreator


class SubTreeCreator(BaseGanttTreeCreator):
    def __init__(self, node_id: int, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.node_id = node_id

    def create(self) -> list[MDMGanttTree]:
        """Создать дерево Ганта по идентификатору узла."""

        root_node = self._get_root_node()

        if (
            self.monitoring
            and root_node is not None
            and self.monitoring != root_node.monitoring
        ):
            root_node = self._get_new_root_node_with_another_monitoring(
                old_root_node=root_node
            )

        if root_node is None:
            return []

        tree = self._get_subtree_for_node(root_node=root_node)
        return tree

    def _get_root_node(self) -> MDMGanttTree | None:
        """Получить корневой узел по id."""

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.id == self.node_id,
            MDMGanttTree.started_plan.isnot(None),
        )

        root_node = self.ods_session.execute(stmt).scalar_one_or_none()
        return root_node

    def _get_new_root_node_with_another_monitoring(
        self, old_root_node: MDMGanttTree
    ) -> MDMGanttTree | None:
        """
        Получить новый корневой узел, который представляет данную операцию,
        но с другим мониторингом.
        """

        stmt = select(MDMGanttTree).where(
            MDMGanttTree.project_code == old_root_node.project_code,
            MDMGanttTree.level == old_root_node.level,
            MDMGanttTree.operation_name == old_root_node.operation_name,
            MDMGanttTree.monitoring == self.monitoring,
            MDMGanttTree.started_plan.isnot(None),
        )
        new_root_node = self.ods_session.execute(stmt).scalar_one_or_none()
        return new_root_node
