from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from models.news.primavera import IssueAttribute
from models.news.primavera import IssueValue
from services.news import get_need_date


@dataclass
class SyncPrimaveraDAL:
    ods_session: Session

    def get_primavera_news(self, keyword: str, attribs):
        if keyword == "oper":
            subquery = (
                select(IssueValue.is_row_id)
                .where(
                    IssueAttribute.is_attrib_name == "ВехаДФ16",
                    IssueValue.is_value.is_(None),
                )
                .join(
                    IssueAttribute,
                    IssueValue.is_attrib_id == IssueAttribute.is_attrib_id,
                )
                .order_by(IssueValue.is_value_id)
            )
        else:
            subquery = (
                select(IssueValue.is_row_id)
                .where(
                    IssueAttribute.is_attrib_name == "ВехаДФ16",
                    IssueValue.is_value.isnot(None),
                )
                .join(
                    IssueAttribute,
                    IssueValue.is_attrib_id == IssueAttribute.is_attrib_id,
                )
                .order_by(IssueValue.is_value_id)
            )

        recursion_subquery = (
            select(IssueValue.is_row_id)
            .where(
                IssueAttribute.is_attrib_name == "УровеньРекурсии",
                IssueValue.is_value == "1",
            )
            .join(
                IssueAttribute, IssueValue.is_attrib_id == IssueAttribute.is_attrib_id
            )
        )

        rows = self.ods_session.execute(subquery).scalars().all()

        need_date_stmt = (
            select(IssueValue.created)
            .where(
                IssueValue.is_row_id.in_(rows),
            )
            .order_by(IssueValue.created.desc())
            .distinct()
        )
        date = self.ods_session.execute(need_date_stmt).scalar()
        if date:
            need_date = get_need_date(date)
        else:
            need_date = None

        contract_version = select(IssueAttribute.is_contract_version)
        max_version_rows = self.ods_session.execute(contract_version).scalars().all()
        max_version = max(max_version_rows)

        stmt = None
        if need_date is not None:
            stmt = (
                select(IssueValue)
                .where(
                    IssueAttribute.is_attrib_name.in_(attribs),
                    IssueAttribute.is_contract_version == max_version,
                    IssueValue.is_row_id.in_(rows),
                    IssueValue.is_row_id.in_(recursion_subquery),
                    IssueValue.created >= need_date,
                )
                .join(
                    IssueAttribute,
                    IssueValue.is_attrib_id == IssueAttribute.is_attrib_id,
                )
                .order_by(IssueAttribute.is_attrib_name)
            )

        result = self.ods_session.execute(stmt).scalars().all()
        return result

    def get_primavera_attribs(self):
        contract_version = select(IssueAttribute.is_contract_version)
        max_version_rows = self.ods_session.execute(contract_version).scalars().all()
        max_version = max(max_version_rows)

        stmt = select(IssueAttribute.is_attrib_id, IssueAttribute.is_attrib_name).where(
            IssueAttribute.is_contract_version == max_version
        )
        result = self.ods_session.execute(stmt).all()
        return result
