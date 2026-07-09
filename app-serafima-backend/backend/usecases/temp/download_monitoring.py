from dataclasses import dataclass

from database import SyncODSSessionFactory
from database.unit_of_work import SyncUnitOfWorkManager
from enums.monitoring_category import MonitoringCatalogCategoryEnum
from schemas.temp.monitoring_catalog import (
    MonitoringCatalogDTO,
)


@dataclass
class DownloadMonitoringVersionsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(self):
        with SyncODSSessionFactory() as ods_session:
            with self.uow_manager as uow:
                year_idx = 0
                cd_idx = 1
                monitoring_versions = (
                    uow.monitoring_catalog.download_monitoring_versions(ods_session)
                )

                pydantic_objs = []

                for moni in monitoring_versions:
                    year = moni[year_idx]
                    if "-" in moni[cd_idx]:
                        cd_name, cd_num = moni[cd_idx].split("-")
                        cd_num = int(cd_num)
                    else:
                        cd_name = moni[cd_idx]
                        cd_num = None
                    match cd_name:
                        case "ТМ":
                            category = MonitoringCatalogCategoryEnum.TM_MONITORING
                        case "СД":
                            category = MonitoringCatalogCategoryEnum.BUSINESS_PLAN
                        case "М":
                            category = MonitoringCatalogCategoryEnum.BUSINESS_PLAN
                    pydantic_objs.append(
                        MonitoringCatalogDTO(
                            monitoring_cd=cd_name,
                            monitoring_num=cd_num,
                            monitoring_year=year,
                            category=category,
                            full_name=f"{moni[year_idx]} {moni[cd_idx]}",
                        )
                    )

                uow.monitoring_catalog.upsert_monitoring_versions(pydantic_objs)
