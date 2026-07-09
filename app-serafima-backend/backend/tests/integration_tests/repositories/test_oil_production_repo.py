import pytest
from factories import InvestmentProjectFactory
from factories import PPProductsFactory
from sqlalchemy.orm import Session

from enums.pp_product import Product
from exceptions.api import PPProductsNotFound
from models.oil_production.pp_products import PPProductsModel
from repositories.oil_production import OilProductionRepository
from schemas.oil_production.pp_products import PPProductsCreate
from schemas.oil_production.pp_products import PPProductsUpdate


def test_create_pp_products(session: Session, get_pp_product_by_id):
    # Arrange
    investment_project = InvestmentProjectFactory()
    repository = OilProductionRepository(session)

    # Act
    pp_product = repository.create_pp_products(
        PPProductsCreate(
            product=Product.OIL_PRODUCTION,
            object_id="123",
            investment_project_id=investment_project.id,
        )
    )

    # Assert
    pp_product_from_db = get_pp_product_by_id(pp_product.id)

    assert pp_product_from_db.product == Product.OIL_PRODUCTION
    assert pp_product_from_db.object_id == "123"
    assert pp_product_from_db.investment_project.id == investment_project.id


def test_get_all_products(session: Session):
    # Arrange
    expected_pp_products = PPProductsFactory.create_batch(size=3)
    repository = OilProductionRepository(session)

    # Act
    pp_products_from_db = repository.get_all_pp_products()

    # Assert
    assert {x.id for x in expected_pp_products} == {x.id for x in pp_products_from_db}


def test_get_pp_product_by_id(session: Session):
    # Arrange
    pp_product = PPProductsFactory()
    repository = OilProductionRepository(session)

    # Act
    result_pp_product = repository.get_pp_product_by_id(pp_product.id)

    # Assert
    assert isinstance(result_pp_product, PPProductsModel)
    assert result_pp_product.id == pp_product.id


def test_get_pp_product_by_id_with_not_exists_obj(session: Session):
    # Arrange
    not_existing_id = 99999
    repository = OilProductionRepository(session)

    # Act
    result_pp_product = repository.get_pp_product_by_id(not_existing_id)

    # Assert
    assert result_pp_product is None


def test_get_pp_product_by_id_with_not_exists_obj_and_raise_exc(session: Session):
    # Arrange
    not_existing_id = 99999
    repository = OilProductionRepository(session)

    # Act and Assert
    with pytest.raises(PPProductsNotFound):
        repository.get_pp_product_by_id(not_existing_id, raise_exc=True)


def test_get_pp_object_ids(session: Session):
    # Arrange
    investment_project = InvestmentProjectFactory()
    other_investment_project = InvestmentProjectFactory()
    PPProductsFactory(
        investment_project=investment_project,
        product=Product.OIL_PRODUCTION,
        object_id="111, 222,333",
    )
    PPProductsFactory(
        investment_project=investment_project,
        product=Product.OIL_PRODUCTION,
        object_id="444",
    )
    PPProductsFactory(  # Не попадет в выборку - другой тип продукта
        investment_project=investment_project,
        product=Product.WATER_INJECTION,
        object_id="123",
    )
    PPProductsFactory(  # Не попадет в выборку - другой инвестпроект
        investment_project=other_investment_project,
        product=Product.OIL_PRODUCTION,
        object_id="456",
    )
    session.flush()

    # Act
    repository = OilProductionRepository(session)
    pp_object_ids = repository.get_pp_products_object_ids(
        product=Product.OIL_PRODUCTION.value,
        investment_project_id=investment_project.id,
    )

    # Assert
    assert set(pp_object_ids) == {"111", "222", "333", "444"}


def test_update_pp_product(session: Session):
    # Arrange
    pp_product = PPProductsFactory(object_id="111")
    repository = OilProductionRepository(session)
    data_to_update = PPProductsUpdate(object_id="222")

    # Act
    updated_pp_product = repository.update_pp_product(pp_product.id, data_to_update)

    # Assert
    assert isinstance(updated_pp_product, PPProductsModel)
    assert pp_product.id == updated_pp_product.id
    assert updated_pp_product.object_id == "222"


def test_delete_pp_product(session: Session, get_pp_product_by_id):
    # Arrange
    pp_product = PPProductsFactory()
    repository = OilProductionRepository(session)

    # Act
    repository.delete_pp_product(pp_product.id)

    # Assert
    pp_product_from_db = get_pp_product_by_id(pp_product.id)
    assert pp_product_from_db is None


def test_delete_pp_product_not_found(session: Session):
    # Arrange
    not_existing_id = 99999
    repository = OilProductionRepository(session)

    # Act and Assert
    with pytest.raises(PPProductsNotFound):
        repository.delete_pp_product(not_existing_id)
