from collections import defaultdict
from dataclasses import dataclass
from enum import IntEnum

from sqlalchemy import bindparam
from sqlalchemy import text
from sqlalchemy.orm import Session

from database.unit_of_work import SyncUnitOfWorkManager
from schemas.kpr_value_operations import KPRValueOperationDetail
from schemas.kpr_value_operations import KPRValueOperationList


class KPRValueAttrib(IntEnum):
    INVESTMENT_PROJECT_NAME = 1
    OPERATION_NAME = 6
    STARTED_PLAN = 7
    FINISHED_PLAN = 8
    STARTED_FACT = 9
    FINISHED_FACT = 10
    STATUS = 11


@dataclass
class GetKPRValueOperationsUseCase:
    uow_manager: SyncUnitOfWorkManager
    ods_session: Session
    investment_project_id: int

    def __call__(self) -> KPRValueOperationList:
        with self.uow_manager as uow:
            investment_project = uow.invest_projects.get_by_id(
                self.investment_project_id
            )
            investment_project_name = investment_project.name
            investment_project_name = investment_project_name.replace(
                "УН", "участка недр"
            )

        with self.ods_session as session:
            stmt = text(
                f"""
                SELECT kpr_row_id
                FROM df.kpr_value
                WHERE kpr_attrib_id = 1 AND kpr_value = '{investment_project_name}'
                """
            )
            target_rows = session.scalars(stmt).all()

            stmt = text(
                """
                SELECT kpr_row_id, kpr_attrib_id, kpr_value
                FROM df.kpr_value
                WHERE kpr_attrib_id IN (1, 6, 7, 8, 9, 10, 11)
                    AND kpr_row_id IN :target_rows
            """
            ).bindparams(
                bindparam("target_rows", expanding=True), target_rows=target_rows
            )
            rows = session.execute(stmt).all()

            records = defaultdict(dict)

            for row in rows:
                records[row.kpr_row_id].update({row.kpr_attrib_id: row.kpr_value})

        result = []

        for record in records.values():
            result.append(
                KPRValueOperationDetail(
                    investment_project_id=self.investment_project_id,
                    investment_project_name=record[
                        KPRValueAttrib.INVESTMENT_PROJECT_NAME
                    ],
                    operation_name=record[KPRValueAttrib.OPERATION_NAME],
                    started_plan=record[KPRValueAttrib.STARTED_PLAN],
                    finished_plan=record[KPRValueAttrib.FINISHED_PLAN],
                    started_fact=record[KPRValueAttrib.STARTED_FACT],
                    finished_fact=record[KPRValueAttrib.FINISHED_FACT],
                    status=record[KPRValueAttrib.STATUS],
                )
            )

        return KPRValueOperationList(data=result)
