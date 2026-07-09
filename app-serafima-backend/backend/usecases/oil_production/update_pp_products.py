from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.oil_production.pp_products import PPProductsResponse
from schemas.oil_production.pp_products import PPProductsUpdate


@dataclass
class UpdatePPProductsUseCase:
    uow_manager: SyncUnitOfWorkManager
    pp_product_id: int
    to_update: PPProductsUpdate

    def __call__(self):
        with self.uow_manager as uow:
            obj = uow.oil_production.update_pp_product(
                id=self.pp_product_id, to_update=self.to_update
            )

            result = PPProductsResponse.model_validate(obj)
            return result
