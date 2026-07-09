from dataclasses import dataclass
from typing import Iterable

from sqlalchemy import text
from sqlalchemy.orm import Session


@dataclass
class InvestmentToProjectMappingDTO:
    project_name: str
    project_code: str
    investment_project_name: str


@dataclass
class MdmDAL:
    mdm_session: Session

    def get_invest_project_names_by_project_codes(
        self, project_codes: Iterable[str]
    ) -> dict[str, str]:
        stmt = text(
            """
            SELECT
                DISTINCT ON (sp.value, sp1.value)
                left(trim(so.value), 12) AS "project_code",
                sp1.value AS "investment_project_name"
            FROM
                mdm.link_okv_project lop
            JOIN
                mdm.satellite_okv so
                ON so.hash_key = lop.okv_hash_key
            JOIN
                mdm.satellite_project sp
                ON sp.hash_key = lop.project_hash_key AND sp.dictionary_id = 112
            JOIN
                mdm.link_project_parent lpp
                ON lpp.project_hash_key = sp.hash_key
            JOIN
                mdm.satellite_project sp1
                ON sp1.hash_key = lpp.parent_hash_key AND sp1.dictionary_id = 112
            WHERE 1=1
                AND left(trim(so.value), 12) IN :project_codes;
            """
        )
        rows = self.mdm_session.execute(stmt, {"project_codes": tuple(project_codes)})

        project_code_on_invest_project_name = {
            row.project_code: row.investment_project_name for row in rows
        }
        return project_code_on_invest_project_name

    def get_well_pads_names_by_project_codes(
        self, project_codes: Iterable[str]
    ) -> dict[str, str]:
        stmt = text(
            """
            SELECT
                DISTINCT on (sp.value)
                left(trim(so.value), 12) AS "project_code",
                sp.value AS "project_name"
            FROM
                mdm.link_okv_project lop
            JOIN
                mdm.satellite_okv so
                ON so.hash_key = lop.okv_hash_key
            JOIN
                mdm.satellite_project sp
                ON sp.hash_key = lop.project_hash_key AND sp.dictionary_id = 112
            WHERE 1=1
                AND left(trim(so.value), 12) IN :project_codes;
            """
        )
        rows = self.mdm_session.execute(stmt, {"project_codes": tuple(project_codes)})

        project_code_on_well_pad_name = {
            row.project_code: row.project_name for row in rows
        }
        return project_code_on_well_pad_name
