from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from models.project_percent.mto_data import MTODataModel
from models.project_percent.nomenclature import NomenclatureModel
from models.project_percent.pir_smr import PirSmrModel
from models.project_percent.temporary_solutions import TemporarySolutionsModel
from schemas.temp.project_percent import MTODataDTO
from schemas.temp.project_percent import TemporarySolutionsDTO


@dataclass
class ProjectPercentRepository:
    session: Session

    def insert_temporary_solutions(self, rows: list[TemporarySolutionsDTO]):
        query = insert(TemporarySolutionsModel).values([x.model_dump() for x in rows])
        query = query.on_conflict_do_update(
            index_elements=["project_code"],
            set_={
                TemporarySolutionsModel.created_at: query.excluded.created_at,
                TemporarySolutionsModel.updated_at: query.excluded.updated_at,
                TemporarySolutionsModel.name: query.excluded.name,
                TemporarySolutionsModel.fact: query.excluded.fact,
                TemporarySolutionsModel.plan: query.excluded.plan,
            },
        )
        self.session.execute(query)
        self.session.commit()

    def insert_pir_smr(self, rows: list):
        query = insert(PirSmrModel).values([x.model_dump() for x in rows])
        query = query.on_conflict_do_update(
            index_elements=["project_code", "mvz"],
            set_={
                PirSmrModel.created_at: query.excluded.created_at,
                PirSmrModel.updated_at: query.excluded.updated_at,
                PirSmrModel.object_id: query.excluded.object_id,
                PirSmrModel.name: query.excluded.name,
                PirSmrModel.mvz_object_id: query.excluded.mvz_object_id,
                PirSmrModel.mvz_project_id: query.excluded.mvz_project_id,
                PirSmrModel.fact_pir: query.excluded.fact_pir,
                PirSmrModel.plan_pir: query.excluded.plan_pir,
                PirSmrModel.fact_mto: query.excluded.fact_mto,
                PirSmrModel.plan_mto: query.excluded.plan_mto,
                PirSmrModel.fact_smr: query.excluded.fact_smr,
                PirSmrModel.plan_smr: query.excluded.plan_smr,
            },
        )
        self.session.execute(query)
        self.session.commit()

    def insert_mto_data(self, rows: list[MTODataDTO]):
        query = insert(MTODataModel).values([x.model_dump() for x in rows])
        query = query.on_conflict_do_update(
            index_elements=["nomenclature_id", "mvz", "mvz_cd", "meausure_unit_cd"],
            set_={
                MTODataModel.percent_plan: query.excluded.percent_plan,
                MTODataModel.percent_fact: query.excluded.percent_fact,
                MTODataModel.amount_plan: query.excluded.amount_plan,
                MTODataModel.amount_fact: query.excluded.amount_fact,
                MTODataModel.amount_total: query.excluded.amount_total,
            },
        )
        self.session.execute(query)
        self.session.commit()

    def get_or_create_nomenclature(self, name: str):
        select_query = select(NomenclatureModel).where(NomenclatureModel.name == name)
        result = self.session.execute(select_query).scalar_one_or_none()
        if not result:
            query = insert(NomenclatureModel).values(name=name)
            self.session.execute(query)
            self.session.commit()
        return self.session.execute(select_query).scalar_one_or_none()

    def get_all_mto_data(
        self,
        project_cd: str | None = None,
        project_name: str | None = None,
        investment_project_id: int | None = None,
    ) -> list[MTODataModel]:
        query = select(MTODataModel)
        if project_cd:
            query = query.where(MTODataModel.project_cd.like(f"%{project_cd}%"))
        if project_name:
            query = query.where(MTODataModel.project_name.like(f"%{project_name}%"))
        if investment_project_id:
            query = query.where(
                MTODataModel.investment_project_id == investment_project_id
            )
        query = query.order_by(
            MTODataModel.project_cd,
            MTODataModel.project_name,
            MTODataModel.investment_project_id,
            MTODataModel.id,
        )
        return self.session.execute(query).scalars().all()
