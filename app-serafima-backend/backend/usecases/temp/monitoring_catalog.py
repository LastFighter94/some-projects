from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from enums.monitoring_category import MonitoringCatalogCategoryEnum
from schemas.temp.monitoring_catalog import MonitoringCatalogCreate
from schemas.temp.monitoring_catalog import MonitoringCatalogListResponse
from schemas.temp.monitoring_catalog import MonitoringCatalogResponse


@dataclass
class CreateMonitoringCatalogUseCase:
    to_create: MonitoringCatalogCreate
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> MonitoringCatalogResponse:
        with self.uow_manager as uow:
            if self.to_create.monitoring_num:
                full_name = f"{self.to_create.monitoring_year} {self.to_create.monitoring_cd}-{self.to_create.monitoring_num}"
            else:
                full_name = (
                    f"{self.to_create.monitoring_year} {self.to_create.monitoring_cd}"
                )

            match self.to_create.monitoring_cd:
                case "ТМ":
                    category = MonitoringCatalogCategoryEnum.TM_MONITORING
                case "СД":
                    category = MonitoringCatalogCategoryEnum.BUSINESS_PLAN
                case "М":
                    category = MonitoringCatalogCategoryEnum.BUSINESS_PLAN

            obj = uow.monitoring_catalog.create(self.to_create, full_name, category)
            response = MonitoringCatalogResponse.model_validate(
                obj, from_attributes=True
            )
            return response


@dataclass
class ListMonitoringCatalogUseCase:
    uow_manager: SyncUnitOfWorkManager
    category: str

    def __call__(self) -> MonitoringCatalogListResponse:
        result = []
        with self.uow_manager as uow:
            items = uow.monitoring_catalog.get_all(self.category)
            for item in items:
                response = MonitoringCatalogResponse(
                    id=item.id, full_name=item.full_name
                )
                result.append(response)
            sorted_result = self.sort_by_year(result)
            return MonitoringCatalogListResponse(data=sorted_result)

    def sort_by_year(self, items):
        if self.category == "monitoring":
            sorted_items_by_num = sorted(
                items, key=lambda x: int(x.full_name.split("-")[-1]), reverse=True
            )
        else:
            sorted_items_by_num = items
        sorted_items_by_year = sorted(
            sorted_items_by_num, key=lambda x: x.full_name.split()[0], reverse=True
        )
        return sorted_items_by_year


@dataclass
class DeleteMonitoringCatalogUseCase:
    uow_manager: SyncUnitOfWorkManager
    data_id: int

    def __call__(self):
        with self.uow_manager as uow:
            uow.monitoring_catalog.delete(self.data_id)
