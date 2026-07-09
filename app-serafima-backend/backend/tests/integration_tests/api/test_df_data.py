import pytest
from factories import DFCatalogFactory
from factories import DFDataFactory
from factories import InvestmentProjectFactory
from factories import PermissionFactory
from factories import RoleFactory
from factories import UserFactory
from fastapi import status
from helpers.df_data import check_df_data_attrs

from models.df.df_data import DFType


pytestmark = pytest.mark.truncate


def test_get_df_catalog(client, test_user_data):
    # Arrange
    investment_project = InvestmentProjectFactory()
    role = RoleFactory(permissions=[PermissionFactory(codename="calendar_read")])
    UserFactory(
        roles=[role],
        roles__investment_project=investment_project,
        **dict(test_user_data),
    )
    DFCatalogFactory.create_batch(size=3)

    # Act
    response = client.get(
        "/api/v1/df/catalog/",
        params={"investment_project_id": investment_project.id},
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK
    assert len(response.json()["df_catalog"]) == 3


def test_get_all_df_data(client):
    DFDataFactory.create_batch(size=3)

    response = client.get("/api/v1/df/")

    assert response.status_code == status.HTTP_200_OK
    df_data = response.json()["df_data"]
    assert len(df_data) == 3


def test_get_df_data_by_id(client):
    df_data = DFDataFactory()

    response = client.get("/api/v1/df/" + f"{df_data.id}")

    assert response.status_code == status.HTTP_200_OK
    df_data_from_response = response.json()
    check_df_data_attrs(expected=df_data, fact=df_data_from_response)


def test_get_df_data_by_type(client):
    for df_type in [item.value for item in DFType]:
        df_data = DFDataFactory(df_type=df_type)

        response = client.get("/api/v1/df/" + f"?df_type={df_type}")

        assert response.status_code == status.HTTP_200_OK
        df_data_from_response = response.json()["df_data"][0]
        check_df_data_attrs(expected=df_data, fact=df_data_from_response)
