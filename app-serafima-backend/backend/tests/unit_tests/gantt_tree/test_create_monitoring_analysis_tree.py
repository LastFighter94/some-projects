from datetime import date

from mdm.models import MDMGanttTree
from services.gantt_tree.analysis import MonitoringAnalysisTree


def test_analysis_tree_for_level_1_with_equal_dates():
    source_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_plan=date(2024, 1, 1),
            finished_plan=date(2024, 10, 10),
        ),
    ]
    target_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_fact=date(2024, 1, 1),
            finished_fact=date(2024, 10, 10),
        ),
    ]
    analysis_creator = MonitoringAnalysisTree(
        source_tree=source_tree, target_tree=target_tree
    )

    analysis_tree = analysis_creator.create()

    assert analysis_tree == source_tree


def test_analysis_tree_for_level_1_with_different_started_dates():
    source_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_plan=date(2024, 1, 1),
            finished_plan=date(2024, 10, 10),
        ),
    ]
    target_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_fact=date(2024, 2, 2),
            finished_fact=date(2024, 10, 10),
        ),
    ]
    analysis_creator = MonitoringAnalysisTree(
        source_tree=source_tree, target_tree=target_tree
    )

    analysis_tree = analysis_creator.create()

    assert analysis_tree == [*source_tree, *target_tree]


def test_analysis_tree_for_level_1_with_different_finished_dates():
    source_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_plan=date(2024, 1, 1),
            finished_plan=date(2024, 10, 10),
        ),
    ]
    target_tree = [
        MDMGanttTree(
            level=1,
            operation_name="Инвест проект 1",
            started_fact=date(2024, 1, 1),
            finished_fact=date(2024, 9, 9),
        ),
    ]
    analysis_creator = MonitoringAnalysisTree(
        source_tree=source_tree, target_tree=target_tree
    )

    analysis_tree = analysis_creator.create()

    assert analysis_tree == [*source_tree, *target_tree]


def test_analysis_tree_for_level_2():
    source_tree = [
        MDMGanttTree(
            level=2,
            operation_name="Проект 1",
            project_code="11.111.1.11",
            started_plan=date(2024, 1, 1),
            finished_plan=date(2024, 10, 10),
        ),
        MDMGanttTree(
            level=2,
            operation_name="Проект 2",
            project_code="22.222.2.22",
            started_plan=date(2024, 1, 1),
            finished_plan=date(2024, 10, 10),
        ),
    ]
    target_tree = [
        MDMGanttTree(
            level=2,
            operation_name="Проект 1",
            project_code="11.111.1.11",
            started_fact=date(2024, 1, 1),
            finished_fact=date(2024, 10, 10),
        ),
        MDMGanttTree(
            level=2,
            operation_name="Проект 2",
            project_code="22.222.2.22",
            started_fact=date(2024, 9, 9),
            finished_fact=date(2024, 10, 10),
        ),
    ]
    analysis_creator = MonitoringAnalysisTree(
        source_tree=source_tree, target_tree=target_tree
    )

    analysis_tree = analysis_creator.create()

    assert analysis_tree == [*source_tree, target_tree[1]]
