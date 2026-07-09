import os

import pytest
from factories import InvestmentProjectFactory
from factories import ProjectFactory
from fastapi import status

from enums.project_gate import ProjectGate
from enums.project_type import ProjectType


pytestmark = pytest.mark.truncate


@pytest.mark.usefixtures("mock_upload_checkpoints_directory")
def test_upload_un_passport(
    client, create_excel_file, get_project_by_id, sync_get_un_passport_by_id
):
    # Arrange
    invest_project = InvestmentProjectFactory()
    project_to_gate_two = ProjectFactory(
        investment_project=invest_project,
        gate=ProjectGate.ONE,
        mvz_code="МВЗ12345",
        type=ProjectType.WELL_PAD,
    )
    project_not_transition = ProjectFactory(
        investment_project=invest_project,
        gate=ProjectGate.ONE,
        type=ProjectType.WELL_PAD,
    )
    excel_file = create_excel_file(
        {
            "Раздел ОКВ": ["Обустройство КП нефть"],
            "Код ОКВ": [project_to_gate_two.mvz_code],
            "КП": ["КП №001"],
        }
    )

    # Act
    response = client.post(
        f"/api/v1/investment_projects/{invest_project.id}/files/passport_un",
        files={
            "file": (
                "test.xlsx",
                excel_file,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            )
        },
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    # Проверка что проект которого нет в паспорте УН не перешел на второй гейт
    project_not_transition_from_db = get_project_by_id(project_not_transition.id)
    assert project_not_transition_from_db.gate == ProjectGate.ONE

    # Проверка что проект который есть в паспорте УН перешел на второй гейт
    project_to_gate_two_from_db = get_project_by_id(project_to_gate_two.id)
    assert project_to_gate_two_from_db.gate == ProjectGate.TWO

    # Проверка того проект ссылается на запись паспорта УН в БД
    assert project_to_gate_two_from_db.un_passport_file_id is not None
    un_passport_model = sync_get_un_passport_by_id(
        project_to_gate_two_from_db.un_passport_file_id
    )

    # Проверка сохранения паспорта УН в файловой системе и содержимого этого файла
    assert os.path.exists(un_passport_model.file_path)
    with open(un_passport_model.file_path, "rb") as f:
        assert f.read() == excel_file.getvalue()
