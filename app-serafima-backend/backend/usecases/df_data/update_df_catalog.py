from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.df_data import DFCatalogResponse
from schemas.df.df_data import DFCatalogUpdate


@dataclass
class UpdateDFCatalogUseCase:
    df_catalog_id: int
    to_update: DFCatalogUpdate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> DFCatalogResponse:
        with self.uow_manager as uow:
            obj = uow.df_data.update_catalog(self.df_catalog_id, self.to_update)
            df_catalog_response = DFCatalogResponse.model_validate(
                obj, from_attributes=True
            )
            return df_catalog_response
