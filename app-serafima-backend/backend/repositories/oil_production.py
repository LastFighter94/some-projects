from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from enums.pp_product import Product
from exceptions.api import PPProductsNotFound
from models.oil_production.pp_products import PPProductsModel
from schemas.oil_production.pp_products import PPProductsCreate
from schemas.oil_production.pp_products import PPProductsUpdate


@dataclass
class OilProductionRepository:
    session: Session

    def create_pp_products(self, to_create: PPProductsCreate):
        pp_product = PPProductsModel(
            product=to_create.product.value,
            object_id=to_create.object_id,
            investment_project_id=to_create.investment_project_id,
        )
        self.session.add(pp_product)
        self.session.flush()
        return pp_product

    def update_pp_product(self, id, to_update: PPProductsUpdate):
        updated_object = self.get_pp_product_by_id(id, raise_exc=True)

        update_data = to_update.model_dump(exclude_unset=True)

        for key, value in update_data.items():
            if hasattr(updated_object, key):
                setattr(updated_object, key, value)

        self.session.merge(updated_object)
        self.session.flush()

        return updated_object

    def get_pp_product_by_id(
        self, id: int, raise_exc: bool = False
    ) -> PPProductsModel | None:
        stmt = select(PPProductsModel).where(PPProductsModel.id == id)

        obj = self.session.scalars(stmt).first()

        if raise_exc and not obj:
            raise PPProductsNotFound

        return obj

    def get_all_pp_products(self) -> list[PPProductsModel]:
        stmt = select(PPProductsModel)
        stmt = stmt.order_by(PPProductsModel.id)

        result = self.session.execute(stmt).scalars().all()
        return result

    def get_pp_products_object_ids(
        self, product: Product, investment_project_id: int
    ) -> list[str]:
        stmt = (
            select(PPProductsModel)
            .where(PPProductsModel.product == product)
            .where(PPProductsModel.investment_project_id == investment_project_id)
        )
        model_objs = self.session.scalars(stmt).all()

        if model_objs is None:
            return []

        object_ids = [
            x.strip()
            for model_obj in model_objs
            for x in model_obj.object_id.split(",")
        ]
        uniq_object_ids = list(set(object_ids))

        return uniq_object_ids

    def delete_pp_product(self, id: int) -> None:
        obj_to_delete = self.get_pp_product_by_id(id, raise_exc=True)

        self.session.delete(obj_to_delete)
        self.session.flush()
