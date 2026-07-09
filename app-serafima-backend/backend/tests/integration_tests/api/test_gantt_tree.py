from datetime import date
from http import HTTPStatus

import pytest
from factories import MDMGanttTreeFactory
from fastapi import status
from helpers.gantt_tree import nodes_attribute_equality_check


pytestmark = pytest.mark.truncate_mdm


def test_get_tree_by_project_codes(client):
    # Arrange
    expected_tree = [
        # Инвест проект
        MDMGanttTreeFactory(id=1, level=1),
        # Проект
        MDMGanttTreeFactory(
            id=2,
            level=2,
            parent_id=1,
            project_code="01.2.02.333",
            mvz_code="МВЗ12345678",
        ),
        # Операции
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
        MDMGanttTreeFactory(id=4, level=3, parent_id=2),
        MDMGanttTreeFactory(id=5, level=4, parent_id=3),
        MDMGanttTreeFactory(id=6, level=5, parent_id=5),
        MDMGanttTreeFactory(id=7, level=5, parent_id=5),
    ]

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"project_code": "01.2.02.333", "mvz_code": "МВЗ12345678"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


def test_get_tree_by_project_codes_with_many_nodes(client):
    # Arrange
    expected_tree = [
        MDMGanttTreeFactory(id=1, level=1),
        MDMGanttTreeFactory(
            id=2, level=2, parent_id=1, project_code="11.", mvz_code="МВЗ_1"
        ),
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
        MDMGanttTreeFactory(id=4, level=1),
        MDMGanttTreeFactory(
            id=5, level=2, parent_id=4, project_code="11.", mvz_code="МВЗ_1"
        ),
        MDMGanttTreeFactory(id=6, level=3, parent_id=5),
    ]

    MDMGanttTreeFactory(id=7, level=1)
    MDMGanttTreeFactory(
        id=8, level=2, parent_id=7, project_code="22.", mvz_code="МВЗ_2"
    )
    MDMGanttTreeFactory(id=9, level=3, parent_id=8)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"project_code": "11.", "mvz_code": "МВЗ_1"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


def test_get_tree_by_project_codes_and_monitoring(client):
    # Arrange
    expected_tree = [
        MDMGanttTreeFactory(id=1, level=1),
        MDMGanttTreeFactory(
            id=2,
            level=2,
            parent_id=1,
            project_code="11.",
            mvz_code="МВЗ_1",
            monitoring="М-01",
        ),
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
    ]

    MDMGanttTreeFactory(id=4, level=1)
    MDMGanttTreeFactory(
        id=5,
        level=2,
        parent_id=4,
        project_code="11.",
        mvz_code="МВЗ_1",
        monitoring="М-02",
    )
    MDMGanttTreeFactory(id=6, level=3, parent_id=5)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"project_code": "11.", "mvz_code": "МВЗ_1", "monitoring": "М-01"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


@pytest.mark.parametrize(
    "max_level,expected_ids",
    [
        (3, {1, 2, 3, 4}),
        (4, {1, 2, 3, 4, 5}),
    ],
)
def test_get_tree_by_project_codes_with_max_level(client, max_level, expected_ids):
    # Arrange
    MDMGanttTreeFactory(id=1, level=1)
    MDMGanttTreeFactory(
        id=2, level=2, parent_id=1, project_code="11.", mvz_code="МВЗ_1"
    )
    MDMGanttTreeFactory(id=3, level=3, parent_id=2)
    MDMGanttTreeFactory(id=4, level=3, parent_id=2)
    MDMGanttTreeFactory(id=5, level=4, parent_id=3)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"project_code": "11.", "mvz_code": "МВЗ_1", "max_level": max_level},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK
    ids_from_response = {node["id"] for node in response.json()["gantt_items"]}

    assert expected_ids == ids_from_response


def test_get_tree_by_project_codes_with_other_project_at_the_investment_project(
    client,
):
    # Arrange
    expected_tree = [
        MDMGanttTreeFactory(id=1, level=1),
        MDMGanttTreeFactory(
            id=2,
            level=2,
            parent_id=1,
            project_code="01.2.02.333",
            mvz_code="МВЗ12345678",
        ),
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
    ]
    # Другой проект у данного инвест проекта
    MDMGanttTreeFactory(
        id=8,
        level=2,
        parent_id=1,
        project_code="22.2.02.2222",
        mvz_code="МВЗ22222222",
    ),
    MDMGanttTreeFactory(id=9, level=3, parent_id=8),

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"project_code": "01.2.02.333", "mvz_code": "МВЗ12345678"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


@pytest.mark.parametrize(
    "node_id, expected_ids",
    [
        (3, {3, 5, 6, 7}),
        (4, {4}),
        (5, {5, 6, 7}),
        (100, set()),
    ],
)
def test_get_tree_by_node_id(client, node_id, expected_ids):
    # Arrange

    # Инвест проект
    MDMGanttTreeFactory(id=1, level=1)
    # Проект
    MDMGanttTreeFactory(id=2, level=2, parent_id=1)
    # Операции
    MDMGanttTreeFactory(id=3, level=3, parent_id=2)
    MDMGanttTreeFactory(id=4, level=3, parent_id=2)
    MDMGanttTreeFactory(id=5, level=4, parent_id=3)
    MDMGanttTreeFactory(id=6, level=5, parent_id=5)
    MDMGanttTreeFactory(id=7, level=5, parent_id=5)

    # Act
    response = client.get("/api/v1/scripts/gantt_tree", params={"node_id": node_id})

    # Assert
    assert response.status_code == status.HTTP_200_OK

    ids_from_response = {node["id"] for node in response.json()["gantt_items"]}

    assert expected_ids == ids_from_response


def test_get_tree_by_node_id_with_another_monitoring(client):
    # Arrange
    # В этом дереве есть узел с идентификатором 3, с мониторингом М-1
    MDMGanttTreeFactory(id=1, level=1)
    MDMGanttTreeFactory(id=2, level=2, parent_id=1)
    MDMGanttTreeFactory(
        id=3,
        level=3,
        parent_id=2,
        monitoring="M-1",
        operation_name="Название операции",
        project_code="1.1.1.1",
    ),
    MDMGanttTreeFactory(id=4, level=4, parent_id=3)

    # В этом дереве есть узел представляющий ту же операцию, но с мониторингом М-2
    MDMGanttTreeFactory(id=5, level=1),
    MDMGanttTreeFactory(id=6, level=2, parent_id=5),
    MDMGanttTreeFactory(
        id=7,
        level=3,
        parent_id=6,
        monitoring="M-2",
        operation_name="Название операции",
        project_code="1.1.1.1",
    ),
    MDMGanttTreeFactory(id=8, level=4, parent_id=7),

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree", params={"node_id": 3, "monitoring": "M-2"}
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]
    assert {7, 8} == {node["id"] for node in gantt_from_response}


def test_get_tree_by_invest_project_name(client):
    # Arrange
    expected_tree = [
        # Инвест проект
        MDMGanttTreeFactory(id=1, level=1, operation_name="Инвест проект"),
        # Проект
        MDMGanttTreeFactory(id=2, level=2, parent_id=1),
        # Операции
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
        MDMGanttTreeFactory(id=4, level=3, parent_id=2),
        MDMGanttTreeFactory(id=5, level=4, parent_id=3),
        MDMGanttTreeFactory(id=6, level=5, parent_id=5),
        MDMGanttTreeFactory(id=7, level=5, parent_id=5),
    ]

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree", params={"invest_project_name": "Инвест проект"}
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


def test_get_tree_by_invest_project_name_with_many_nodes(client):
    # Arrange
    expected_tree = [
        MDMGanttTreeFactory(id=1, level=1, operation_name="Инвест проект"),
        MDMGanttTreeFactory(id=2, level=2, parent_id=1),
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
        MDMGanttTreeFactory(id=4, level=1, operation_name="Инвест проект"),
        MDMGanttTreeFactory(id=5, level=2, parent_id=4),
        MDMGanttTreeFactory(id=6, level=3, parent_id=5),
    ]

    MDMGanttTreeFactory(id=7, level=1, operation_name="Другой инвест проект")
    MDMGanttTreeFactory(id=8, level=2, parent_id=7)
    MDMGanttTreeFactory(id=9, level=3, parent_id=8)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree", params={"invest_project_name": "Инвест проект"}
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


def test_get_gantt_tree_by_invest_project_name_and_monitoring(client):
    # Arrange
    expected_tree = [
        MDMGanttTreeFactory(
            id=1, level=1, operation_name="Инвест проект", monitoring="M-01"
        ),
        MDMGanttTreeFactory(id=2, level=2, parent_id=1),
        MDMGanttTreeFactory(id=3, level=3, parent_id=2),
    ]

    MDMGanttTreeFactory(
        id=4, level=1, operation_name="Инвест проект", monitoring="M-02"
    )
    MDMGanttTreeFactory(id=5, level=2, parent_id=4)
    MDMGanttTreeFactory(id=6, level=3, parent_id=5)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"invest_project_name": "Инвест проект", "monitoring": "M-01"},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    gantt_from_response = response.json()["gantt_items"]

    nodes_attribute_equality_check(
        expected_nodes=expected_tree, fact_nodes=gantt_from_response
    )


@pytest.mark.parametrize(
    "max_level,expected_ids",
    [
        (2, {1, 2, 3}),
        (3, {1, 2, 3, 4, 5}),
        (4, {1, 2, 3, 4, 5, 6}),
    ],
)
def test_get_tree_by_invest_project_name_with_max_level(
    client, max_level, expected_ids
):
    # Arrange
    MDMGanttTreeFactory(id=1, level=1, operation_name="Инвест проект")
    MDMGanttTreeFactory(id=2, level=2, parent_id=1)
    MDMGanttTreeFactory(id=3, level=2, parent_id=1)
    MDMGanttTreeFactory(id=4, level=3, parent_id=2)
    MDMGanttTreeFactory(id=5, level=3, parent_id=2)
    MDMGanttTreeFactory(id=6, level=4, parent_id=5)

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={"invest_project_name": "Инвест проект", "max_level": max_level},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK
    ids_from_response = {node["id"] for node in response.json()["gantt_items"]}

    assert expected_ids == ids_from_response


def test_get_gantt_analysis_tree(client):
    # Arrange
    # Исходное дерево
    MDMGanttTreeFactory(
        id=1,
        level=1,
        operation_name="Инвест проект",
        project_code=None,
        monitoring="M-01",
        started_plan=date(2024, 1, 1),
        finished_plan=date(2024, 5, 5),
    )
    MDMGanttTreeFactory(
        id=2,
        level=2,
        operation_name="Проект 1",
        project_code="1.1.1.1",
        parent_id=1,
        started_plan=date(2024, 1, 1),
        finished_plan=date(2024, 5, 5),
    )
    MDMGanttTreeFactory(
        id=3,
        level=3,
        parent_id=2,
        started_plan=date(2024, 1, 1),
        finished_plan=date(2024, 5, 5),
        operation_name="Название операции 1",
        project_code="1.1.1.1",
    )

    # Сравниваемое дерево
    MDMGanttTreeFactory(
        id=4,
        level=1,
        operation_name="Инвест проект",
        project_code=None,
        monitoring="M-02",
        started_fact=date(2024, 1, 1),
        finished_fact=date(2024, 5, 5),
    )
    MDMGanttTreeFactory(
        id=5,
        level=2,
        operation_name="Проект 1",
        project_code="1.1.1.1",
        parent_id=4,
        started_fact=date(2024, 1, 1),
        finished_fact=date(2024, 5, 5),
    )
    MDMGanttTreeFactory(
        id=6,
        level=3,
        parent_id=5,
        started_fact=date(2024, 1, 1),
        finished_fact=date(2024, 8, 8),
        operation_name="Название операции 1",
        project_code="1.1.1.1",
    )

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree",
        params={
            "invest_project_name": "Инвест проект",
            "monitoring": "M-01",
            "comparison_monitoring": "M-02",
        },
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    ids_from_response = {node["id"] for node in response.json()["gantt_items"]}
    assert {1, 2, 3, 6} == ids_from_response


def test_check_for_plan_deviations(client):
    # Arrange
    # Дерево, которое запрашивает клиент
    MDMGanttTreeFactory(
        level=1,
        id=1,
        finished_plan=None,
        finished_fact=None,
    )
    MDMGanttTreeFactory(
        level=2,
        id=2,
        parent_id=1,
        finished_plan=None,
        finished_fact=None,
    )
    MDMGanttTreeFactory(
        level=2,
        id=3,
        parent_id=1,
        finished_plan=None,
        finished_fact=None,
    )

    # Поддерево для узла с id 2 с отклонением на 4 уровне
    MDMGanttTreeFactory(
        level=3,
        id=4,
        parent_id=2,
        finished_plan=date(2024, 1, 10),
        finished_fact=date(2024, 1, 5),  # Третий уровень без отклонений
    )
    MDMGanttTreeFactory(
        level=4,
        id=5,
        parent_id=4,
        finished_plan=None,
        finished_fact=None,
    )
    MDMGanttTreeFactory(
        level=4,
        id=6,
        parent_id=4,
        finished_plan=date(2024, 1, 1),
        finished_fact=date(2024, 1, 10),  # На четвертом есть отклонение
    )

    # Поддерево для узла с id 3 без отклонений
    MDMGanttTreeFactory(
        level=3,
        id=7,
        parent_id=3,
        finished_plan=None,
        finished_fact=None,
    )
    MDMGanttTreeFactory(
        level=4,
        id=8,
        parent_id=7,
        finished_plan=date(2024, 1, 10),
        finished_fact=date(2024, 1, 5),
    )

    # Act
    response = client.get(
        "/api/v1/scripts/gantt_tree", params={"node_id": 1, "max_level": 2}
    )

    # Assert
    assert response.status_code == HTTPStatus.OK

    tree_from_response = response.json()["gantt_items"]
    root_node, node_with_deviation, node_without_deviation = tree_from_response

    assert root_node["id"] == 1
    assert root_node["has_levels_below_plan_deviations"] is None

    assert node_with_deviation["id"] == 2
    assert node_with_deviation["has_levels_below_plan_deviations"] is True

    assert node_without_deviation["id"] == 3
    assert node_without_deviation["has_levels_below_plan_deviations"] is False
