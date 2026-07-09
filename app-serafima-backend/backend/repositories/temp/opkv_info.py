from typing import Sequence

from sqlalchemy import delete
from sqlalchemy import insert
from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import Session

from exceptions.api import OPKVDataError
from exceptions.api import OPKVDataNotFound
from models.temp.opkv_info import OPKVInfoModel
from schemas.temp.opkv_info import OPKVUpsert


class OPKVRepository:
    def __init__(self, session: Session):
        self.session = session

    def upsert(
        self, to_upsert_list: list[OPKVUpsert], remove_old_data: bool = False
    ) -> int:
        try:
            if remove_old_data:
                self.session.execute(delete(OPKVInfoModel))
            query = insert(OPKVInfoModel).values(
                [x.model_dump() for x in to_upsert_list]
            )
            self.session.execute(query)
            self.session.commit()
        except Exception as exc:
            raise OPKVDataError(str(exc))

        return len(to_upsert_list)

    def get_all(
        self,
        cluster_id: int | None = None,
        investment_project_id: int | None = None,
        status: str | None = None,
        affect_is: bool | None = None,
    ) -> Sequence[OPKVInfoModel]:
        stmt = select(OPKVInfoModel)
        if cluster_id:
            stmt = stmt.where(OPKVInfoModel.cluster_id == cluster_id)
        if investment_project_id:
            stmt = stmt.where(
                OPKVInfoModel.investment_project_id == investment_project_id
            )
        if status:
            stmt = stmt.where(OPKVInfoModel.status == status)
        if affect_is is not None:
            stmt = stmt.where(OPKVInfoModel.affect_is == affect_is)  # noqa
        stmt = stmt.order_by(OPKVInfoModel.id)
        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_cluster_counts_info(
        self,
        cluster_name: str | None = None,
    ) -> list:
        sql = """SELECT * from (
            SELECT cl.id as cluster_id, cl.name as cluster_name, op.deviation_cd, count(*) from temp.opkv_info as op
            JOIN serafima.clusters as cl on cl.id = op.cluster_id
            WHERE deviation_cd in ('ВВЛ', 'с отставанием') and op.cluster_id IS NOT NULL
            GROUP BY cl.id, cluster_name, deviation_cd
            UNION ALL
            SELECT cl.id as cluster_id, cl.name as cluster_name, op.deviation_cd, count(*) from temp.opkv_info as op
            JOIN serafima.clusters as cl on cl.id = op.cluster_id
            WHERE deviation_cd = 'в плане' and op.cluster_id IS NOT NULL and "status" = 'строится'
            GROUP BY cl.id, cluster_name, deviation_cd ORDER BY cluster_id, deviation_cd
            ) as t
            """
        if cluster_name:
            sql += f" WHERE t.cluster_name like '{cluster_name}';"
        sql = text(sql)
        result = self.session.execute(sql)
        return result.fetchall()

    def get_by_id(self, opkv_id: int) -> OPKVInfoModel:
        stmt = (
            select(OPKVInfoModel)
            .where(OPKVInfoModel.id == opkv_id)
            .order_by(OPKVInfoModel.id)
        )
        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise OPKVDataNotFound
        return obj

    def delete_by_category_invest_project(
        self, category: str, investment_project_id: int
    ):
        stmt = delete(OPKVInfoModel).where(
            OPKVInfoModel.category == category,
            OPKVInfoModel.investment_project_id == investment_project_id,
        )
        self.session.execute(stmt)
        self.session.flush()
