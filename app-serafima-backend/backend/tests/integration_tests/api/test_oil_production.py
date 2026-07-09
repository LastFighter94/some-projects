from http import HTTPStatus

from factories import InvestmentProjectFactory
from factories import PPProductsFactory
from fastapi import status
from helpers.pp_products import check_pp_products_objects_response_list

from enums.pp_product import Product


def test_update_pp_products_objects(client, get_pp_product_by_id):
    # Arrange
    pp_product = PPProductsFactory()
    data_to_update = {"object_id": "111, 222"}

    # Act
    response = client.patch(
        f"/api/v1/oil_production/pp_products_objects/{pp_product.id}",
        json=data_to_update,
    )

    # Assert
    assert response.status_code == HTTPStatus.OK

    response_content = response.json()
    obj_from_db = get_pp_product_by_id(response_content["id"])

    data_from_db = {
        "product": obj_from_db.product,
        "object_id": obj_from_db.object_id,
        "investment_project_id": obj_from_db.investment_project_id,
    }
    data_from_response = {
        "product": response_content["product"],
        "object_id": response_content["object_id"],
        "investment_project_id": response_content["investment_project"]["id"],
    }
    assert data_from_db == data_from_response

    expected_data = {
        "product": pp_product.product,
        "object_id": data_to_update["object_id"],
        "investment_project_id": pp_product.investment_project_id,
    }
    assert data_from_db == expected_data


def test_delete_pp_products_objects(client, get_pp_product_by_id):
    # Arrange
    pp_product = PPProductsFactory()

    # Act
    response = client.delete(
        f"/api/v1/oil_production/pp_products_objects/{pp_product.id}"
    )

    # Assert
    assert response.status_code == status.HTTP_204_NO_CONTENT

    pp_product_from_db = get_pp_product_by_id(pp_product.id)
    assert pp_product_from_db is None


def test_get_pp_products_objects(client):
    # Arrange
    investment_project = InvestmentProjectFactory()

    # Создание продуктов всех возможных типов
    products = [
        PPProductsFactory(investment_project=investment_project, product=e.value)
        for e in Product
    ]

    # Act
    response = client.get("/api/v1/oil_production/pp_products_objects")

    # Assert
    assert response.status_code == status.HTTP_200_OK

    data_from_response = response.json()["data"]

    check_pp_products_objects_response_list(
        response_list=data_from_response, objs_from_db=products
    )


def test_create_pp_products_objects(client, get_pp_product_by_id):
    # Arrange
    investment_project = InvestmentProjectFactory()
    data_to_create = {
        "product": Product.INTRA_BUSH_WATER_INJECTION.value,
        "object_id": "123, 456",
        "investment_project_id": investment_project.id,
    }

    # Act
    response = client.post(
        "/api/v1/oil_production/pp_products_objects", json=data_to_create
    )

    # Assert
    assert response.status_code == status.HTTP_200_OK

    response_content = response.json()
    obj_from_db = get_pp_product_by_id(response_content["id"])

    data_from_db = {
        "product": obj_from_db.product,
        "object_id": obj_from_db.object_id,
        "investment_project_id": obj_from_db.investment_project_id,
    }
    data_from_response = {
        "product": response_content["product"],
        "object_id": response_content["object_id"],
        "investment_project_id": response_content["investment_project"]["id"],
    }
    assert data_from_db == data_from_response
    assert data_from_db == data_to_create
