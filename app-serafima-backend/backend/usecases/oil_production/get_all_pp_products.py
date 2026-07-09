from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.oil_production.pp_products import PPProductsListResponse


@dataclass
class GetAllPPProductsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with self.uow_manager as uow:
            obj_list = uow.oil_production.get_all_pp_products()
            return PPProductsListResponse(data=obj_list)
