from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from exceptions.api import MonitoringCatalogDataError
from schemas.temp.opex import OpexDetail
from schemas.temp.opex import OpexInfo
from schemas.temp.opex import OpexListResponse
from services.temp.get_closest_monitoring import get_lower_monitoring_version

MONTH_INDEX = {
    "Январь": 0,
    "Февраль": 1,
    "Март": 2,
    "Апрель": 3,
    "Май": 4,
    "Июнь": 5,
    "Июль": 6,
    "Август": 7,
    "Сентябрь": 8,
    "Октябрь": 9,
    "Ноябрь": 10,
    "Декабрь": 11,
}


@dataclass
class GetOpexItemsUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int
    monitoring_version: str | None = None

    def __call__(self) -> OpexListResponse:
        with self.uow_manager as uow:
            try:
                monitoring = uow.monitoring_catalog.get_by_name(self.monitoring_version)
            except MonitoringCatalogDataError:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="opex",
                    invest_project_id=self.investment_project_id,
                )

            invest_project = uow.invest_projects.get_by_id(self.investment_project_id)
            if not invest_project:
                raise InvestProjectNotFound

            opex_data = uow.opex.get_all(
                investment_project_id=invest_project.id,
                monitoring_id=monitoring.id,
            )
            if not opex_data and "ТМ" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager,
                    self.monitoring_version,
                    parser_type="opex",
                    invest_project_id=self.investment_project_id,
                )
                monitoring_id = monitoring.id
                opex_data = uow.opex.get_all(
                    invest_project.id,
                    monitoring_id,
                )

            if not opex_data and "СД" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager, self.monitoring_version, parser_type="opex"
                )
                monitoring_id = monitoring.id
                opex_data = uow.opex.get_all(
                    investment_project_id=invest_project.id,
                    monitoring_id=monitoring_id,
                )
            elif not opex_data and " М" in self.monitoring_version:
                monitoring = get_lower_monitoring_version(
                    self.uow_manager, self.monitoring_version, parser_type="opex"
                )
                monitoring_id = monitoring.id
                opex_data = uow.opex.get_all(
                    investment_project_id=invest_project.id,
                    monitoring_id=monitoring_id,
                )
                if not opex_data:
                    monitoring = get_lower_monitoring_version(
                        self.uow_manager,
                        self.monitoring_version,
                        parser_type="opex",
                        invest_project_id=self.investment_project_id,
                    )
                    monitoring_id = monitoring.id
                    opex_data = uow.opex.get_all(
                        monitoring_id,
                        invest_project.id,
                    )
                    if not opex_data:
                        monitoring = sorted(
                            uow.monitoring_catalog.get_by_monitoring_cd(
                                monitoring_cd="СД"
                            ),
                            key=lambda x: x.monitoring_year,
                            reverse=True,
                        )[0]
                        monitoring_id = monitoring.id
                        opex_data = uow.opex.get_all(
                            monitoring_id,
                            invest_project.id,
                        )
        opex_items = []
        for item in opex_data:
            obj = OpexDetail(
                id=item.id,
                monitoring=item.monitoring.full_name,
                category=item.category,
                month=item.month,
                value=item.value,
                info=OpexInfo(
                    created_at=item.created_at,
                ),
            )
            opex_items.append(obj)
        opex_items.sort(key=lambda x: (x.category, MONTH_INDEX[x.month]))

        return OpexListResponse(
            investment_project_id=self.investment_project_id,
            items=opex_items,
        )
