from dataclasses import dataclass

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from exceptions.api import InvestProjectNotFound
from models import InvestmentProjectModel
from models import ProjectModel
from schemas.projects.clusters import ClusterResponse
from schemas.projects.clusters import InvProjectClusterUpdate


@dataclass
class InvestmentProjectDTO:
    id: int
    name: str
    projects_count: int
    description: str | None = None
    cluster: ClusterResponse | None = None


@dataclass
class SyncInvestmentProjectsRepository:
    session: Session

    def get_by_id(
        self, invest_project_id: int, raise_exc: bool = False
    ) -> InvestmentProjectModel | None:
        stmt = select(InvestmentProjectModel).where(
            InvestmentProjectModel.id == invest_project_id
        )
        obj = self.session.scalars(stmt).first()
        if raise_exc and not obj:
            raise InvestProjectNotFound
        return obj

    def get_by_name(self, name: str, partial=False, raise_exc: bool = True):
        if not name:
            return None
        stmt = select(InvestmentProjectModel).where(InvestmentProjectModel.name == name)
        if partial:
            search = "%{}%".format(name)
            stmt = select(InvestmentProjectModel).where(
                InvestmentProjectModel.name.like(search)
            )

        result = (self.session.execute(stmt)).scalars().one_or_none()
        if not result and raise_exc:
            raise InvestProjectNotFound(
                f"Инвестиционный проект {name} не найден в базе данных"
            )
        return result

    def get_ids_by_names(self, names: list[str]):
        stmt = select(InvestmentProjectModel.id, InvestmentProjectModel.name).where(
            InvestmentProjectModel.name.in_(names)
        )
        result = self.session.execute(stmt).all()
        return result

    def get_all(self) -> list[InvestmentProjectModel]:
        stmt = select(InvestmentProjectModel)
        result = self.session.execute(stmt).scalars().all()
        return result

    def get_all_with_project_count(self) -> list[InvestmentProjectDTO]:
        project_count_subquery = (
            select(
                ProjectModel.investment_project_id,
                func.count(ProjectModel.id).label("project_count"),
            )
            .group_by(ProjectModel.investment_project_id)
            .subquery()
        )

        stmt = select(
            InvestmentProjectModel, project_count_subquery.c.project_count
        ).outerjoin(
            project_count_subquery,
            InvestmentProjectModel.id == project_count_subquery.c.investment_project_id,
        )
        rows = self.session.execute(stmt).all()

        result = []
        for investment_project, project_count in rows:
            cluster = (
                ClusterResponse(
                    id=investment_project.cluster.id,
                    name=investment_project.cluster.name,
                )
                if investment_project.cluster
                else None
            )
            obj = InvestmentProjectDTO(
                id=investment_project.id,
                name=investment_project.name,
                cluster=cluster,
                description=investment_project.description,
                projects_count=project_count or 0,
            )
            result.append(obj)
        return result

    def get_lower_names_on_ids(self):
        select_stmt = select(InvestmentProjectModel)
        invest_projects_objs = self.session.scalars(select_stmt)
        invest_project_name_on_id = {
            obj.name.lower(): obj.id for obj in invest_projects_objs
        }
        return invest_project_name_on_id

    def bulk_insert_by_names(self, names: list[str]):
        unique_names = {name.lower(): name for name in names}.values()
        data_to_insert = [{"name": name} for name in unique_names]

        stmt = insert(InvestmentProjectModel).values(data_to_insert)
        stmt = stmt.on_conflict_do_update(
            index_elements=[func.lower(InvestmentProjectModel.name)],
            set_=dict(name=stmt.excluded.name),
        )

        self.session.execute(stmt)

    def update_inv_project_cluster_link(self, to_update: InvProjectClusterUpdate):
        stmt = (
            update(InvestmentProjectModel)
            .where(InvestmentProjectModel.id == to_update.invest_project_id)
            .values(cluster_id=to_update.cluster_id)
        )
        self.session.execute(stmt)
        self.session.flush()
