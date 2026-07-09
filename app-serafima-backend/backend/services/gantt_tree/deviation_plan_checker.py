from typing import Iterable

from sqlalchemy import select
from sqlalchemy.orm import Session

from mdm.models import MDMGanttTree


class TreeDeviationPlanChecker:
    MAX_QUERIES = 10

    def __init__(self, ods_session: Session):
        self.ods_session = ods_session

    def check(self, nodes: Iterable[MDMGanttTree]) -> dict[int, bool]:
        # Получаем идентификаторы узлов для которых будем проверять отклонения на нижних
        # уровнях, т.е. в поддеревьях, где данные узлы будут являться корневыми
        target_node_ids = self._get_lowest_level_node_ids(nodes)

        result = dict.fromkeys(target_node_ids, False)

        # Словарь для поиска корневого узла при обнаружении отклонения
        child_on_parent_map = {}

        parent_node_ids = target_node_ids

        for _ in range(self.MAX_QUERIES):
            current_level_nodes = self._get_next_level_from_db(parent_node_ids)

            # В список будут попадать узлы у которых нет отклонений и поэтому
            # требуется продолжить поиск на нижележащих уровнях
            parent_node_ids = []

            if not current_level_nodes:
                break

            for current_node in current_level_nodes:
                child_on_parent_map[current_node.id] = current_node.parent_id

                has_deviation = self._has_deviation(current_node)

                if has_deviation:
                    # Получаем идентификатор из target_node_ids который является
                    # родителем для узла с отклонением
                    target_node_id = self._find_target_node(
                        child_node=current_node,
                        target_node_ids=target_node_ids,
                        child_on_parent_map=child_on_parent_map,
                    )
                    result[target_node_id] = has_deviation
                else:
                    parent_node_ids.append(current_node.id)

        return result

    def _has_deviation(self, node: MDMGanttTree) -> bool:
        if node.finished_fact is None or node.finished_plan is None:
            return False

        return (node.finished_fact - node.finished_plan).days > 0

    def _get_lowest_level_node_ids(self, nodes: Iterable[MDMGanttTree]) -> set[int]:
        lowest_level = 0
        result_node_ids = set()

        for node in nodes:
            if node.level > lowest_level:
                lowest_level = node.level
                result_node_ids = {node.id}

            elif node.level == lowest_level:
                result_node_ids.add(node.id)

        return result_node_ids

    def _get_next_level_from_db(self, parent_node_ids: Iterable[int]):
        stmt = select(
            MDMGanttTree.id,
            MDMGanttTree.parent_id,
            MDMGanttTree.finished_fact,
            MDMGanttTree.finished_plan,
        ).where(MDMGanttTree.parent_id.in_(parent_node_ids))

        nodes = self.ods_session.execute(stmt).all()
        return nodes

    def _find_target_node(
        self,
        child_node: MDMGanttTree,
        target_node_ids: set,
        child_on_parent_map: dict,
    ) -> int | None:
        current_node_id = child_node.id
        visited = set()

        while current_node_id:
            if current_node_id in target_node_ids:
                return current_node_id

            if current_node_id in visited:
                break
            visited.add(current_node_id)

            current_node_id = child_on_parent_map.get(current_node_id)
