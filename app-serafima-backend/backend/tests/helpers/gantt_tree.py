from datetime import date
from typing import Iterable

from mdm.models import MDMGanttTree


def nodes_attribute_equality_check(
    expected_nodes: Iterable[MDMGanttTree], fact_nodes: Iterable[dict]
):
    assert len(expected_nodes) == len(fact_nodes)

    expected_nodes = {x.id: x for x in expected_nodes}

    for fact in fact_nodes:
        expected = expected_nodes[fact["id"]]

        assert expected.level == fact["level"]
        assert expected.operation_name == fact["operation_name"]
        assert expected.project_code == fact["project_code"]
        assert expected.mvz_code == fact["mvz_code"]

        assert fact["started_plan"] is not None
        assert expected.started_plan == date.fromisoformat(fact["started_plan"])
