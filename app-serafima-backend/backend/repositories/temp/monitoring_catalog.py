from typing import Sequence

from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from exceptions.api import MonitoringCatalogDataError
from models.temp.monitoring_catalog import MonitoringCatalogModel
from schemas.temp.monitoring_catalog import MonitoringCatalogCreate
from schemas.temp.monitoring_catalog import MonitoringCatalogDTO


class MonitoringCatalogRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(
        self, to_create: MonitoringCatalogCreate, full_name: str, category: str
    ) -> MonitoringCatalogModel:
        try:
            new_obj = MonitoringCatalogModel(
                monitoring_cd=to_create.monitoring_cd,
                monitoring_num=to_create.monitoring_num,
                monitoring_year=to_create.monitoring_year,
                monitoring_abbr=to_create.monitoring_abbr,
                full_name=full_name,
                category=category,
            )
            self.session.add(new_obj)
            self.session.flush()
            return new_obj
        except Exception as exc:
            raise MonitoringCatalogDataError(str(exc))

    def get_all(self, category: str) -> Sequence[MonitoringCatalogModel]:
        stmt = (
            select(MonitoringCatalogModel)
            .where(MonitoringCatalogModel.category == category)
            .order_by(MonitoringCatalogModel.id.desc())
        )
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_by_id(self, data_id: int) -> MonitoringCatalogModel:
        stmt = select(MonitoringCatalogModel).where(
            MonitoringCatalogModel.id == data_id
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise MonitoringCatalogDataError
        return obj

    def get_by_name(
        self, name: str, need_exception: bool = True
    ) -> MonitoringCatalogModel:
        stmt = select(MonitoringCatalogModel).where(
            MonitoringCatalogModel.full_name == name
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None and need_exception:
            raise MonitoringCatalogDataError
        return obj

    def get_by_monitoring_cd(self, monitoring_cd: str = None):
        stmt = select(MonitoringCatalogModel).where(
            MonitoringCatalogModel.monitoring_cd == monitoring_cd
        )
        obj = self.session.execute(stmt).scalars().all()
        return obj

    def delete(self, data_id: int):
        to_delete = self.get_by_id(data_id)
        self.session.delete(to_delete)
        self.session.flush()

    @staticmethod
    def download_monitoring_versions(ods_session):
        stmt = text(
            """
            SELECT df06_start_period, df06_plan_type
            FROM df.df06_entity
            """
        )
        rows = ods_session.execute(stmt).all()
        return rows

    def upsert_monitoring_versions(self, data: list[MonitoringCatalogDTO]):
        with_num_dtos = [x for x in data if x.monitoring_num is not None]
        without_num_dtos = [x for x in data if x.monitoring_num is None]

        if with_num_dtos:
            stmt = insert(MonitoringCatalogModel).values(
                [x.model_dump() for x in with_num_dtos]
            )
            stmt = stmt.on_conflict_do_update(
                index_elements=["monitoring_cd", "monitoring_year", "monitoring_num"],
                set_={
                    "category": stmt.excluded.category,
                    "full_name": stmt.excluded.full_name,
                },
            )
            self.session.execute(stmt)

        if without_num_dtos:
            existing_stmt = select(MonitoringCatalogModel).where(
                MonitoringCatalogModel.monitoring_num.is_(None)
            )
            existing_records = self.session.scalars(existing_stmt).all()
            existing_records = {
                (x.monitoring_cd, x.monitoring_year): x for x in existing_records
            }

            for dto in without_num_dtos:
                key = (dto.monitoring_cd, dto.monitoring_year)

                if key in existing_records:
                    existing_record = existing_records[key]

                    existing_record.category = dto.category
                    existing_record.full_name = dto.full_name
                else:
                    new_record = MonitoringCatalogModel(**dto.model_dump())
                    self.session.add(new_record)

        self.session.flush()
