from dataclasses import dataclass

from sqlalchemy import and_
from sqlalchemy import select
from sqlalchemy import update
from sqlalchemy.orm import Session

from exceptions.api import OperationFieldNotFoundError
from models import OperationModel
from models import ProjectModel


@dataclass
class SyncOperationsRepository:
    session: Session

    def get_by_name(self, operation_name: str):
        stmt = select(OperationModel).where(
            OperationModel.operation_name == operation_name
        )
        result = (self.session.execute(stmt)).scalars().one_or_none()
        return result

    def create_operation(
        self,
        gant_operation_id: int,
        project_code: str,
        mvz_code: str,
        operation_name: str,
        project_id: int,
        invest_project_id: int,
        operation_type: str,
    ):
        """
        Создание новой операции, добавление в БД
        :param gant_operation_id:
        :param project_code:
        :param mvz_code:
        :param operation_name:
        :param project_id:
        :param invest_project_id:
        :param operation_type:
        :return:
        """
        stmt = select(OperationModel).where(
            and_(
                OperationModel.gant_operation_id == gant_operation_id,
                OperationModel.project_code == project_code,
                OperationModel.mvz_code == mvz_code,
                OperationModel.operation_name == operation_name,
            )
        )

        result = self.session.execute(stmt).scalars().one_or_none()

        if not result:
            try:
                operation = OperationModel(
                    gant_operation_id=gant_operation_id,
                    project_code=project_code,
                    mvz_code=mvz_code,
                    operation_name=operation_name,
                    project_id=project_id,
                    invest_project_id=invest_project_id,
                    operation_type=operation_type,
                )
                self.session.add(operation)
                self.session.flush()
                self.session.refresh(operation)
                return operation
            except Exception:
                raise OperationFieldNotFoundError

    def create_invest_operation(
        self,
        gant_operation_id: int,
        operation_name: str,
        invest_project_id: int,
        operation_type: str,
    ):
        """
        Создание новой операции инвест проекта, добавление в БД
        :param gant_operation_id:
        :param operation_name:
        :param invest_project_id:
        :param operation_type:
        :return:
        """
        stmt = select(OperationModel).where(
            OperationModel.operation_name == operation_name,
        )

        result = self.session.execute(stmt).scalars().one_or_none()

        if not result:
            operation = OperationModel(
                operation_name=operation_name,
                gant_operation_id=gant_operation_id,
                invest_project_id=invest_project_id,
                operation_type=operation_type,
            )
            self.session.add(operation)
            self.session.flush()
            self.session.refresh(operation)
            return operation

    def update_operation_id(self, operation_id: int, gant_operation_id_: int):
        """
        Обновление id операции в БД
        :param operation_id:
        :param gant_operation_id_:
        :return:
        """
        stmt = (
            update(OperationModel)
            .where(OperationModel.gant_operation_id == operation_id)
            .values(gant_operation_id=gant_operation_id_)
        )
        self.session.execute(stmt)
        self.session.flush()

    def get_operation_by_id(self, operation_id: int) -> OperationModel | None:
        """
        Получение операции по ID
        :param operation_id:
        :return:
        """
        stmt = select(OperationModel).where(OperationModel.id == operation_id)
        result = self.session.execute(stmt).scalars().one_or_none()
        return result

    def get_operation_id_by_name(self, operation_name: str):
        """
        Получение id операции по названию
        :param operation_name:
        :return:
        """
        stmt = select(OperationModel.id).where(
            OperationModel.operation_name == operation_name
        )
        result = self.session.execute(stmt).scalar()
        return result

    def get_operation_id_by_query(
        self,
        project_code: str,
        mvz_code: str,
        operation_name: str,
    ):
        """
        Получение операции по проектному коду, МВЗ коду и названию операции
        :param project_code:
        :param mvz_code:
        :param operation_name:
        :return:
        """
        stmt = select(OperationModel.id).where(
            and_(
                OperationModel.project_code == project_code,
                OperationModel.mvz_code == mvz_code,
                OperationModel.operation_name == operation_name,
            )
        )

        result = self.session.execute(stmt).scalar()

        return result

    def get_invest_project_id_by_operation_id(self, operation_id: int | list):
        """
        Получение id проекта инвестиций по id операции
        :param operation_id:
        :return:
        """
        if isinstance(operation_id, list):
            stmt = (
                select(ProjectModel.investment_project_id, OperationModel.id)
                .join(OperationModel, ProjectModel.id == OperationModel.project_id)
                .where(OperationModel.id.in_(operation_id))
            )
            result = self.session.execute(stmt).all()
        else:
            stmt = (
                select(ProjectModel.investment_project_id, OperationModel.id)
                .join(OperationModel, ProjectModel.id == OperationModel.project_id)
                .where(OperationModel.id == operation_id)
            )
            result = self.session.execute(stmt).scalar()
        return result
