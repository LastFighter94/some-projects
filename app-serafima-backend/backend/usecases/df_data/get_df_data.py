from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.df_data import DFDataListResponse
from schemas.df.df_data import DFDataResponse


@dataclass
class GetDFDataListUseCase:
    """Получение всех общих данных про ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_type: str = None

    def __call__(self) -> DFDataListResponse:
        with self.uow_manager as uow:
            if self.df_type:
                model_objs = uow.df_data.get_by_filter(self.df_type)
            else:
                model_objs = uow.df_data.get_all()

            pydantic_objs = [
                DFDataResponse.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return DFDataListResponse(df_data=pydantic_objs)


@dataclass
class GetDFDataByIdUseCase:
    """Получение записи про данные ДФ-ХХ"""

    uow_manager: SyncUnitOfWorkManager
    df_data_id: int

    def __call__(self) -> DFDataResponse:
        with self.uow_manager as uow:
            obj = uow.df_data.get_by_id(self.df_data_id)
            result = DFDataResponse.model_validate(obj, from_attributes=True)
            return result
