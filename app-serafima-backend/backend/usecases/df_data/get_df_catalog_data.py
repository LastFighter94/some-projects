from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.df_data import DFCatalogListResponse
from schemas.df.df_data import DFCatalogResponse


@dataclass
class GetDFCatalogListUseCase:
    """Получение данных справочника про ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_type: str = None

    def __call__(self) -> DFCatalogListResponse:
        with self.uow_manager as uow:
            if self.df_type:
                model_objs = uow.df_data.get_catalog_by_filter(df_type=self.df_type)
            else:
                model_objs = uow.df_data.get_catalog_all()

            pydantic_objs = [
                DFCatalogResponse.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return DFCatalogListResponse(df_catalog=pydantic_objs)


@dataclass
class GetDFCatalogByIdUseCase:
    """Получение записи справочника ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_catalog_id: int

    def __call__(self) -> DFCatalogResponse:
        with self.uow_manager as uow:
            obj = uow.df_data.get_catalog_by_id(df_catalog_id=self.df_catalog_id)
            result = DFCatalogResponse.model_validate(obj, from_attributes=True)
            return result
