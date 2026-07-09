import pytest
from sqlalchemy import select

from models.oil_production.pp_products import PPProductsModel


@pytest.fixture
def get_pp_product_by_id(session):
    def inner(id: int) -> PPProductsModel:
        stmt = select(PPProductsModel).where(PPProductsModel.id == id)
        obj = session.execute(stmt).scalar_one_or_none()
        return obj

    return inner
