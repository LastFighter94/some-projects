from datetime import date
from datetime import timedelta

import pytest
from factories import InvestmentProjectFactory
from factories import MDMGanttTreeFactory

from usecases.get_well_pads_status import GetWellPadsStatusUseCase


@pytest.mark.truncate_mdm
@pytest.mark.truncate
def test_get_well_pad_status(client, get_gant_tree_node_by_id, monkeypatch):
    # Arrange

    # В данном тесте не проверяется построение геологического светофора
    monkeypatch.setattr(
        GetWellPadsStatusUseCase,
        "_get_geologic_traffic_light",
        lambda *args, **kwargs: {},
    )

    invest_project = InvestmentProjectFactory(name="Инвест проект")

    # Инвест проект по которому должны получить информацию о готовности
    MDMGanttTreeFactory(
        id=1, level=1, operation_name="Инвест проект", monitoring="2024 M-01"
    ),
    # Первая кустовая по которой должны получить статус готовности
    MDMGanttTreeFactory(
        id=2, parent_id=1, level=2, operation_name="Кустовая площадка 1"
    ),
    MDMGanttTreeFactory(
        id=3,
        parent_id=2,
        level=3,
        operation_name="Земельный отвод",
        # Должно быть выполнение по плану и факту 50%
        started_plan=date.today() - timedelta(days=5),
        finished_plan=date.today() + timedelta(days=5),
        started_fact=date.today() - timedelta(days=5),
        finished_fact=date.today() + timedelta(days=5),
    ),
    MDMGanttTreeFactory(
        id=4,
        parent_id=2,
        level=3,
        operation_name="График строительства скважин",
        # Для плана и факта отсутствуют данные - 0%
        started_plan=date.today(),
        finished_plan=None,
        started_fact=None,
        finished_fact=date.today(),
    ),
    # Вторая кустовая по которой должны получить статус готовности
    MDMGanttTreeFactory(
        id=5, parent_id=1, level=2, operation_name="Кустовая площадка 2"
    ),
    MDMGanttTreeFactory(
        id=6,
        parent_id=5,
        level=3,
        operation_name="Водовод",
        # По плану 0%, по факту 100%
        started_plan=date.today() + timedelta(days=5),
        finished_plan=date.today() + timedelta(days=10),
        started_fact=date.today() - timedelta(days=10),
        finished_fact=date.today() - timedelta(days=5),
    ),
    #
    # Не должны учитываться при подсчете
    #
    # Тот же инвест проект, но с другим мониторингом
    MDMGanttTreeFactory(
        id=7, level=1, operation_name="Инвест проект", monitoring="2024 M-02"
    ),
    MDMGanttTreeFactory(id=8, parent_id=7, level=2, operation_name="Кустовая площадка"),
    # Другой инвест проект
    MDMGanttTreeFactory(
        id=9,
        level=1,
        operation_name="Другой инвест проект",
        monitoring="2024 M-01",
    ),
    MDMGanttTreeFactory(
        id=10, parent_id=9, level=2, operation_name="Кустовая площадка"
    ),

    # Act
    response = client.get(
        "/api/v1/well_pads_status",
        params={"investment_project_id": invest_project.id, "monitoring": "2024 M-01"},
    )

    # Assert
    well_pad_1 = get_gant_tree_node_by_id(node_id=2)
    well_pad_1_operation_1 = get_gant_tree_node_by_id(node_id=3)
    well_pad_1_operation_2 = get_gant_tree_node_by_id(node_id=4)

    well_pad_2 = get_gant_tree_node_by_id(node_id=5)
    well_pad_2_operation = get_gant_tree_node_by_id(node_id=6)

    expected = [
        {
            "name": well_pad_1.operation_name,
            "project_code": well_pad_1.project_code,
            "mvz_code": well_pad_1.mvz_code,
            "tree_gant_id": well_pad_1.id,
            "operations": [
                {
                    "name": well_pad_1_operation_1.operation_name,
                    "project_code": well_pad_1_operation_1.project_code,
                    "mvz_code": well_pad_1_operation_1.mvz_code,
                    "tree_gant_id": well_pad_1_operation_1.id,
                    "plan": 50,
                    "fact": 50,
                },
                {
                    "name": well_pad_1_operation_2.operation_name,
                    "project_code": well_pad_1_operation_2.project_code,
                    "mvz_code": well_pad_1_operation_2.mvz_code,
                    "tree_gant_id": well_pad_1_operation_2.id,
                    "plan": None,
                    "fact": None,
                },
            ],
            "geologic_traffic_light": [],
        },
        {
            "name": well_pad_2.operation_name,
            "project_code": well_pad_2.project_code,
            "mvz_code": well_pad_2.mvz_code,
            "tree_gant_id": well_pad_2.id,
            "operations": [
                {
                    "name": well_pad_2_operation.operation_name,
                    "project_code": well_pad_2_operation.project_code,
                    "mvz_code": well_pad_2_operation.mvz_code,
                    "tree_gant_id": well_pad_2_operation.id,
                    "plan": 0,
                    "fact": 100,
                },
            ],
            "geologic_traffic_light": [],
        },
    ]
    content = response.json()["data"]
    assert content == expected
