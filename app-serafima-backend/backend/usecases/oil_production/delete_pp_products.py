from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager


@dataclass
class DeletePPProductsUseCase:
    uow_manager: SyncUnitOfWorkManager
    pp_product_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.oil_production.delete_pp_product(id=self.pp_product_id)
