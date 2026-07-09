from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import InvestProjectNotFound
from schemas.temp.timeline import TimelineListResponse
from schemas.temp.timeline import TimelineResponse


@dataclass
class GetTimelineUseCase:
    uow_manager: SyncUnitOfWorkManager
    investment_project_id: int
    monitoring_version: str | None
    order: str

    def __call__(self):
        with self.uow_manager as uow:
            monitoring = None
            if self.monitoring_version:
                monitoring = uow.monitoring_catalog.get_by_name(
                    self.monitoring_version, need_exception=True
                )
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            if not investment_project:
                raise InvestProjectNotFound(
                    f"Инвестиционный проект с ID {self.investment_project_id} не найден в базе данных"
                )
            timeline_data = uow.timeline.get_by_investment_project_id(
                investment_project.id,
                monitoring.id if monitoring else None,
                self.order,
            )
            pydantic_objs = [TimelineResponse.model_validate(x) for x in timeline_data]
            return TimelineListResponse(timelines=pydantic_objs)
