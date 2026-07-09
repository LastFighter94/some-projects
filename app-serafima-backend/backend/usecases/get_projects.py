from dataclasses import dataclass

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.projects.project import Project
from schemas.projects.project import ProjectType


@dataclass
class GetProjectsUseCase:
    uow_manager: SyncUnitOfWorkManager

    def __call__(
        self,
        investment_project_id: int,
        projects_types: list[ProjectType] | None,
    ) -> list[Project]:
        with self.uow_manager as uow:
            projects = uow.projects.get_all(
                invest_project_id=investment_project_id, types=projects_types
            )

            project_ids = [project.id for project in projects]
            messages = uow.projects.get_messages_count(project_ids)
            message_count_dict = {
                project.name: project.messages_count for project in messages
            }

            assignments = uow.projects.get_assignments_count(project_ids)
            assignments_count_dict = {
                project.name: project.assignments_count for project in assignments
            }
            pydantic_projects = []

            for project in projects:
                pydantic_projects.append(
                    Project(
                        id=project.id,
                        name=project.name,
                        project_code=project.project_code,
                        mvz_code=project.mvz_code,
                        type=project.type,
                        gate=project.gate,
                        finished_plan=project.finished_plan,
                        plan_fact_days_delta=project.plan_fact_days_delta or 0,
                        messages_count=message_count_dict.get(project.name, 0),
                        assignments_count=assignments_count_dict.get(project.name, 0),
                    )
                )

            return pydantic_projects
