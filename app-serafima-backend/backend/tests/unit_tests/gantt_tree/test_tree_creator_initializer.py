from services.gantt_tree.analysis import AnalysisTreeCreator
from services.gantt_tree.base import DEFAULT_MAX_LEVEL
from services.gantt_tree.invest_project import InvestProjectTreeCreator
from services.gantt_tree.project import ProjectTreeCreator
from services.gantt_tree.subtree import SubTreeCreator
from usecases.gantt.get_gantt_tree import DEFAULT_ANALYSIS_MONITORING
from usecases.gantt.get_gantt_tree import TreeCreatorInitializer


class FakeMDMSession:
    pass


def test_init_tree_for_invest_project():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        invest_project_name="Инвест проект 1",
        max_level=4,
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, InvestProjectTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.invest_project_name == "Инвест проект 1"
    assert tree_creator.monitoring is None
    assert tree_creator.max_level == 4


def test_init_tree_for_invest_project_with_monitoring():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        invest_project_name="Инвест проект 1",
        monitoring="M-123",
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, InvestProjectTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.invest_project_name == "Инвест проект 1"
    assert tree_creator.monitoring == "M-123"
    assert tree_creator.max_level == DEFAULT_MAX_LEVEL


def test_init_tree_for_project():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        project_code="1.1.1.1",
        mvz_code="МВЗ111",
        max_level=4,
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, ProjectTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.project_code == "1.1.1.1"
    assert tree_creator.mvz_code == "МВЗ111"
    assert tree_creator.monitoring is None
    assert tree_creator.max_level == 4


def test_init_tree_for_project_with_monitoring():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        project_code="1.1.1.1",
        mvz_code="МВЗ111",
        monitoring="M-123",
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, ProjectTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.project_code == "1.1.1.1"
    assert tree_creator.mvz_code == "МВЗ111"
    assert tree_creator.monitoring == "M-123"
    assert tree_creator.max_level == DEFAULT_MAX_LEVEL


def test_init_tree_for_node():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        node_id=123,
        max_level=4,
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, SubTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.node_id == 123
    assert tree_creator.monitoring is None
    assert tree_creator.max_level == 4


def test_init_tree_for_node_with_monitoring():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        node_id=123,
        monitoring="M-123",
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, SubTreeCreator)
    assert isinstance(tree_creator.ods_session, FakeMDMSession)
    assert tree_creator.node_id == 123
    assert tree_creator.monitoring == "M-123"
    assert tree_creator.max_level == DEFAULT_MAX_LEVEL


def test_init_analysis_tree_for_invest_project():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        invest_project_name="Инвест проект 1",
        monitoring="M-123",
        comparison_monitoring="T-456",
        max_level=3,
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, AnalysisTreeCreator)
    assert isinstance(tree_creator.source_tree_creator, InvestProjectTreeCreator)
    assert isinstance(tree_creator.target_tree_creator, InvestProjectTreeCreator)

    source_tree_creator = tree_creator.source_tree_creator

    assert isinstance(source_tree_creator.ods_session, FakeMDMSession)
    assert source_tree_creator.invest_project_name == "Инвест проект 1"
    assert source_tree_creator.monitoring == "M-123"
    assert source_tree_creator.max_level == 3

    target_tree_creator = tree_creator.target_tree_creator

    assert isinstance(target_tree_creator.ods_session, FakeMDMSession)
    assert target_tree_creator.invest_project_name == "Инвест проект 1"
    assert target_tree_creator.monitoring == "T-456"
    assert target_tree_creator.max_level == 3


def test_init_analysis_tree_for_project():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        project_code="1.1.1.1",
        mvz_code="МВЗ111",
        monitoring="M-123",
        comparison_monitoring="T-456",
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, AnalysisTreeCreator)
    assert isinstance(tree_creator.source_tree_creator, ProjectTreeCreator)
    assert isinstance(tree_creator.target_tree_creator, ProjectTreeCreator)

    source_tree_creator = tree_creator.source_tree_creator

    assert isinstance(source_tree_creator.ods_session, FakeMDMSession)
    assert source_tree_creator.project_code == "1.1.1.1"
    assert source_tree_creator.mvz_code == "МВЗ111"
    assert source_tree_creator.monitoring == "M-123"
    assert source_tree_creator.max_level == DEFAULT_MAX_LEVEL

    target_tree_creator = tree_creator.target_tree_creator

    assert isinstance(target_tree_creator.ods_session, FakeMDMSession)
    assert target_tree_creator.project_code == "1.1.1.1"
    assert target_tree_creator.mvz_code == "МВЗ111"
    assert target_tree_creator.monitoring == "T-456"
    assert target_tree_creator.max_level == DEFAULT_MAX_LEVEL


def test_init_analysis_tree_for_node():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        project_code="1.1.1.1",
        node_id=123,
        monitoring="M-123",
        comparison_monitoring="T-456",
    )

    tree_creator = initializer.init_creator()

    assert isinstance(tree_creator, AnalysisTreeCreator)
    assert isinstance(tree_creator.source_tree_creator, SubTreeCreator)
    assert isinstance(tree_creator.target_tree_creator, SubTreeCreator)

    source_tree_creator = tree_creator.source_tree_creator

    assert isinstance(source_tree_creator.ods_session, FakeMDMSession)
    assert source_tree_creator.node_id == 123
    assert source_tree_creator.monitoring == "M-123"
    assert source_tree_creator.max_level == DEFAULT_MAX_LEVEL

    target_tree_creator = tree_creator.target_tree_creator

    assert isinstance(target_tree_creator.ods_session, FakeMDMSession)
    assert target_tree_creator.node_id == 123
    assert target_tree_creator.monitoring == "T-456"
    assert target_tree_creator.max_level == DEFAULT_MAX_LEVEL


def test_init_analysis_tree_for_invest_project_with_default_monitoring():
    initializer = TreeCreatorInitializer(
        ods_session=FakeMDMSession(),
        invest_project_name="Инвест проект 1",
        comparison_monitoring="T-456",
    )

    tree_creator = initializer.init_creator()

    source_tree_creator = tree_creator.source_tree_creator

    assert source_tree_creator.invest_project_name == "Инвест проект 1"
    assert source_tree_creator.monitoring == DEFAULT_ANALYSIS_MONITORING

    target_tree_creator = tree_creator.target_tree_creator

    assert target_tree_creator.invest_project_name == "Инвест проект 1"
    assert target_tree_creator.monitoring == "T-456"
