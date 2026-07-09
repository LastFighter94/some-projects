from dataclasses import dataclass

from mdm.models import MDMGanttTree
from services.gantt_tree.base import BaseGanttTreeCreator


class AnalysisTreeCreator(BaseGanttTreeCreator):
    def __init__(
        self,
        source_tree_creator: BaseGanttTreeCreator,
        target_tree_creator: BaseGanttTreeCreator,
    ):
        self.source_tree_creator = source_tree_creator
        self.target_tree_creator = target_tree_creator

    def create(self) -> list[MDMGanttTree]:
        source_tree = self.source_tree_creator.create()
        target_tree = self.target_tree_creator.create()

        analysis_creator = MonitoringAnalysisTree(
            source_tree=source_tree, target_tree=target_tree
        )
        analysis_tree = analysis_creator.create()
        return analysis_tree


@dataclass
class MonitoringAnalysisTree:
    source_tree: list[MDMGanttTree]
    target_tree: list[MDMGanttTree]

    def create(self):
        comparison_tree = []

        target_tree = {
            (node.project_code, node.level, node.operation_name): node
            for node in self.target_tree
        }

        for source_node in self.source_tree:
            target_node = target_tree.get(
                (
                    source_node.project_code,
                    source_node.level,
                    source_node.operation_name,
                )
            )
            if target_node is None:
                continue

            if (
                source_node.started_plan != target_node.started_fact
                or source_node.finished_plan != target_node.finished_fact
            ):
                comparison_tree.append(target_node)

        return [*self.source_tree, *comparison_tree]
