from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.oil_production.pp_products import PPProductsCreate
from schemas.oil_production.pp_products import PPProductsResponse


@dataclass
class CreatePPProductsUseCase:
    uow_manager: SyncUnitOfWorkManager
    pp_product: PPProductsCreate

    def __call__(self):
        with self.uow_manager as uow:
            uow.invest_projects.get_by_id(
                self.pp_product.investment_project_id,
                raise_exc=True,
            )
            obj = uow.oil_production.create_pp_products(self.pp_product)
            result = PPProductsResponse.model_validate(obj)
            return result
