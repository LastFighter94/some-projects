from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.df.kpr_data import KPRDataListResponse
from schemas.df.kpr_data import KPRDataResponse


@dataclass
class GetKPRDataListUseCase:
    """Получение данных справочника про КПР"""

    uow_manager: SyncUnitOfWorkManager
    invest_project_id: int = None

    def __call__(self) -> KPRDataListResponse:
        with self.uow_manager as uow:
            model_objs = uow.df_data.get_kpr_all(self.invest_project_id)

            pydantic_objs = [
                KPRDataResponse.model_validate(obj, from_attributes=True)
                for obj in model_objs
            ]
            return KPRDataListResponse(kpr_data=pydantic_objs)


@dataclass
class GetKPRDataByIdUseCase:
    """Получение записи справочника КПР по ID"""

    uow_manager: SyncUnitOfWorkManager
    kpr_data_id: int

    def __call__(self) -> KPRDataResponse:
        with self.uow_manager as uow:
            obj = uow.df_data.get_kpr_by_id(kpr_data_id=self.kpr_data_id)
            result = KPRDataResponse.model_validate(obj, from_attributes=True)
            return result
