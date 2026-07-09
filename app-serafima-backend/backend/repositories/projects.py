from dataclasses import dataclass
from typing import Iterable

from sqlalchemy import func
from sqlalchemy import select
from sqlalchemy import Sequence
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from enums.project_gate import ProjectGate
from enums.project_type import ProjectType
from models import AssignmentModel
from models import MessageModel
from models import OperationModel
from models import ProjectModel
from schemas import ConfBaseModel


class CreateProjectDTO(ConfBaseModel):
    name: str
    project_code: str
    mvz_code: str
    investment_project_id: int
    type: ProjectType
    gate: ProjectGate = ProjectGate.ONE


@dataclass
class SyncProjectsRepository:
    session: Session

    def get_all(
        self,
        invest_project_id: int | None = None,
        gate: ProjectGate | None = None,
        projects_ids: Iterable[int] | None = None,
        types: Iterable[ProjectType] | None = None,
        mvz_codes: Iterable[str] | None = None,
        with_checkpoints: bool = False,
    ) -> Sequence[ProjectModel]:
        stmt = select(ProjectModel)

        if invest_project_id is not None:
            stmt = stmt.where(ProjectModel.investment_project_id == invest_project_id)

        if gate is not None:
            stmt = stmt.where(ProjectModel.gate == gate)

        if projects_ids is not None:
            stmt = stmt.where(ProjectModel.id.in_(projects_ids))

        if types is not None:
            stmt = stmt.where(ProjectModel.type.in_(types))

        if mvz_codes is not None:
            stmt = stmt.where(ProjectModel.mvz_code.in_(mvz_codes))

        if with_checkpoints:
            stmt = stmt.options(selectinload(ProjectModel.checkpoints))

        result = self.session.scalars(stmt).all()
        return result

    def get_by_id(
        self,
        project_id: int,
        with_checkpoints: bool = False,
        with_investment_project: bool = False,
    ) -> ProjectModel | None:
        stmt = select(ProjectModel).where(ProjectModel.id == project_id)

        if with_checkpoints:
            stmt = stmt.options(selectinload(ProjectModel.checkpoints))

        if with_investment_project:
            stmt = stmt.options(selectinload(ProjectModel.investment_project))

        obj = self.session.execute(stmt).scalar_one_or_none()
        return obj

    def update(self, project: ProjectModel):
        self.session.add(project)
        self.session.flush()

    def bulk_upsert(self, data_items: list[CreateProjectDTO]):
        stmt = insert(ProjectModel).values([x.model_dump() for x in data_items])
        stmt = stmt.on_conflict_do_update(
            index_elements=["project_code", "mvz_code"],
            set_=dict({ProjectModel.name: stmt.excluded.name}),
        )
        self.session.execute(stmt)

    def get_messages_count(self, project_ids: Iterable[int]):
        """
        Получаем кол-во сообщений для проектов
        :param project_ids: список id проектов
        :return: список кортежей с id, названием проекта и кол-вом сообщений
        """
        stmt = (
            select(
                ProjectModel.id,
                ProjectModel.name,
                func.count(MessageModel.id).label("messages_count"),
            )
            .where(ProjectModel.id.in_(project_ids))
            .join(OperationModel, OperationModel.project_id == ProjectModel.id)
            .join(MessageModel, MessageModel.operation_id == OperationModel.id)
            .group_by(ProjectModel.id)
        )
        result = self.session.execute(stmt).all()
        return result

    def get_assignments_count(self, project_ids: Iterable[int]):
        """
        Получаем кол-во поручений для проектов
        :param project_ids: список id проектов
        :return: список кортежей с id, названием проекта и кол-вом поручений
        """
        stmt = (
            select(
                ProjectModel.id,
                ProjectModel.name,
                func.count(AssignmentModel.id).label("assignments_count"),
            )
            .where(ProjectModel.id.in_(project_ids))
            .join(OperationModel, OperationModel.project_id == ProjectModel.id)
            .join(AssignmentModel, AssignmentModel.operation_id == OperationModel.id)
            .group_by(ProjectModel.id)
        )
        result = self.session.execute(stmt).all()
        return result

    def get_project_id(self, project_code: str, mvz_code: str):
        """
        Получение ID проекта по проектному коду и МВЗ коду
        :param project_code:
        :param mvz_code:
        :return:
        """
        stmt = select(ProjectModel.id).where(
            ProjectModel.project_code == project_code, ProjectModel.mvz_code == mvz_code
        )
        result = self.session.execute(stmt).scalar()
        return result

    def get_name_by_id(self, project_id: int) -> str:
        """
        Получение названия проекта по ID
        :param project_id:
        :return:
        """
        stmt = select(ProjectModel.name).where(ProjectModel.id == project_id)
        result = self.session.execute(stmt).scalar()
        return result

    def get_project_by_query(self, project_code: str, mvz_code: str):
        """
        Получение проекта по проектному коду и МВЗ коду
        :param project_code:
        :param mvz_code:
        :return:
        """
        stmt = select(ProjectModel).where(
            ProjectModel.project_code == project_code, ProjectModel.mvz_code == mvz_code
        )
        result = self.session.execute(stmt).scalar_one_or_none()
        return result

    def get_invest_project_ids_by_project_codes(self, project_codes: list[str]):
        """
        Получение списка инвестиционных проектов по списку кодам проектов
        """
        stmt = select(
            ProjectModel.investment_project_id, ProjectModel.project_code
        ).where(ProjectModel.project_code.in_(project_codes))
        result = self.session.execute(stmt).all()
        return result

    def refresh(self, project: ProjectModel):
        self.session.refresh(project)
