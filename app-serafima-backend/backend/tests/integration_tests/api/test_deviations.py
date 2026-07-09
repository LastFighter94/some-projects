import pytest
from factories import DeviationsFactory
from factories import UserFactory
from fastapi import status

from schemas.deviations import DeviationResponse

DEVIATIONS_URL = "/api/v1/deviations"

pytestmark = [pytest.mark.truncate, pytest.mark.truncate_mdm]


def test_get_deviations(client):
    author = UserFactory(work_email="IvanovPP@irkutskoil.ru")
    DeviationsFactory(author=author.work_email)
    DeviationsFactory(author=author.work_email)

    response = client.get(f"{DEVIATIONS_URL}")

    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()["deviations"]) == 2


def test_get_deviation_by_id(client):
    author = UserFactory(work_email="IvanovPP@irkutskoil.ru")
    deviation = DeviationsFactory(id=123, author=author.work_email)

    response = client.get(f"{DEVIATIONS_URL}/123")

    assert response.status_code == status.HTTP_200_OK
    new_deviation = DeviationResponse(**response.json())
    assert deviation.id == new_deviation.id


def test_get_deviation_by_operation_id(client):
    first_author = UserFactory(work_email="IvanovPP@irkutskoil.ru")
    second_author = UserFactory(work_email="PetrovPP@irkutskoil.ru")
    DeviationsFactory(operation_id=365000, author=first_author.work_email)
    DeviationsFactory(operation_id=365000, author=second_author.work_email)
    DeviationsFactory(operation_id=365001, author=first_author.work_email)

    response = client.get(f"{DEVIATIONS_URL}/operation/365000")

    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()["deviations"]) == 2
    assert response.json()["deviations"][0]["author"] == first_author.work_email
