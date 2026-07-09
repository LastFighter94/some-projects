from dataclasses import dataclass

from sqlalchemy.orm import Session

from schemas.gant import GantListResponse
from schemas.gant import GantTreeNode
from services.gantt_tree.analysis import AnalysisTreeCreator
from services.gantt_tree.base import BaseGanttTreeCreator
from services.gantt_tree.deviation_plan_checker import TreeDeviationPlanChecker
from services.gantt_tree.invest_project import InvestProjectTreeCreator
from services.gantt_tree.project import ProjectTreeCreator
from services.gantt_tree.subtree import SubTreeCreator


DEFAULT_ANALYSIS_MONITORING = "2024 СД"


@dataclass
class GetGanttTreeUseCase:
    ods_session: Session
    invest_project_name: str | None = None
    invest_project_id: int | None = None
    project_code: str | None = None
    mvz_code: str | None = None
    monitoring: str | None = None
    max_level: int | None = None
    node_id: int | None = None
    comparison_monitoring: str | None = None

    def __call__(self) -> GantListResponse:
        tree_creator_initializer = TreeCreatorInitializer(
            ods_session=self.ods_session,
            invest_project_name=self.invest_project_name,
            invest_project_id=self.invest_project_id,
            project_code=self.project_code,
            mvz_code=self.mvz_code,
            monitoring=self.monitoring,
            max_level=self.max_level,
            node_id=self.node_id,
            comparison_monitoring=self.comparison_monitoring,
        )
        tree_creator = tree_creator_initializer.init_creator()

        if tree_creator is None:
            return []

        tree = tree_creator.create()

        if self.max_level is not None:
            checker = TreeDeviationPlanChecker(self.ods_session)
            plan_deviation_result = checker.check(tree)

            gantt_tree_nodes = []

            for node in tree:
                model = GantTreeNode.model_validate(node)

                if node.id in plan_deviation_result:
                    has_deviation = plan_deviation_result[node.id]
                    model.has_levels_below_plan_deviations = has_deviation

                gantt_tree_nodes.append(model)

        else:
            gantt_tree_nodes = [GantTreeNode.model_validate(node) for node in tree]

        response_model = GantListResponse(gantt_items=gantt_tree_nodes)
        return response_model


@dataclass
class TreeCreatorInitializer:
    ods_session: Session
    invest_project_name: str | None = None
    invest_project_id: int | None = None
    project_code: str | None = None
    mvz_code: str | None = None
    monitoring: str | None = None
    max_level: int | None = None
    node_id: int | None = None
    comparison_monitoring: str | None = None

    def init_creator(self) -> BaseGanttTreeCreator | None:
        common_params = {
            "ods_session": self.ods_session,
            "max_level": self.max_level,
        }

        if self.comparison_monitoring:
            return self._init_analysis_tree_creator(common_params)

        return self._init_tree_creator(self.monitoring, common_params)

    def _init_analysis_tree_creator(
        self, common_params: dict
    ) -> BaseGanttTreeCreator | None:
        source_monitoring = self.monitoring or DEFAULT_ANALYSIS_MONITORING

        source_tree_creator = self._init_tree_creator(
            monitoring=source_monitoring, common_params=common_params
        )
        target_tree_creator = self._init_tree_creator(
            monitoring=self.comparison_monitoring, common_params=common_params
        )

        if source_tree_creator and target_tree_creator:
            return AnalysisTreeCreator(
                source_tree_creator=source_tree_creator,
                target_tree_creator=target_tree_creator,
            )
        return None

    def _init_tree_creator(
        self, monitoring: str | None, common_params: dict
    ) -> BaseGanttTreeCreator | None:
        if self.invest_project_id:
            return InvestProjectTreeCreator(
                invest_project_id=self.invest_project_id,
                monitoring=monitoring,
                **common_params,
            )
        elif self.invest_project_name:
            return InvestProjectTreeCreator(
                invest_project_name=self.invest_project_name,
                monitoring=monitoring,
                **common_params,
            )
        if self.project_code and self.mvz_code:
            return ProjectTreeCreator(
                project_code=self.project_code,
                mvz_code=self.mvz_code,
                monitoring=monitoring,
                **common_params,
            )
        if self.node_id is not None:
            return SubTreeCreator(
                node_id=self.node_id,
                monitoring=monitoring,
                **common_params,
            )
        return None
