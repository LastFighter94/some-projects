from dataclasses import dataclass
from typing import Sequence

from psycopg2 import IntegrityError
from sqlalchemy import select
from sqlalchemy import text
from sqlalchemy.orm import Session

from exceptions.api import GateGradeDataError
from exceptions.api import GateHistoryDataError
from models import GateHistoryModel
from models.projects.gate_grade_class import GateGradeClassModel
from schemas.projects.gate_grade import GateGradeUpsert
from schemas.projects.gate_history import GateHistoryCreate


@dataclass
class SyncGateHistoryAndGradeRepository:
    session: Session

    def get_history_by_project(self, project_id: int) -> Sequence[GateHistoryModel]:
        stmt = (
            select(GateHistoryModel)
            .where(
                GateHistoryModel.project_id == project_id,
            )
            .order_by(GateHistoryModel.gate)
        )

        result = self.session.execute(stmt)
        return result.scalars().all()

    def get_gate_grade_by_project(
        self, project_id: int
    ) -> Sequence[GateGradeClassModel]:
        stmt = select(GateGradeClassModel).where(
            GateGradeClassModel.project_id == project_id,
        )

        obj = self.session.execute(stmt).scalar_one_or_none()
        if obj is None:
            raise GateGradeDataError
        return obj

    def create_history(self, to_create: GateHistoryCreate) -> GateHistoryModel:
        new_obj = GateHistoryModel(
            checklist_id=to_create.checklist.id,
            project_id=to_create.project.id,
            created_by_id=getattr(to_create.created_by, "id", None),
            gate=to_create.gate,
            file_path=to_create.file_path,
            file_name=to_create.file_name,
            accepted_gate_date=to_create.accepted_gate_date,
            target_days_delta=to_create.target_days_delta,
            cause_delta_text=to_create.cause_delta_text,
            addon_actions=to_create.addon_actions,
            is_auto_mode=to_create.is_auto_mode,
        )
        if to_create.responsible_user:
            new_obj.responsible_user_id = to_create.responsible_user.id

        try:
            self.session.add(new_obj)
            self.session.flush()
        except IntegrityError as exc:
            raise GateHistoryDataError(str(exc.orig))
        return new_obj

    def upsert_gate_grade(self, to_upsert: GateGradeUpsert):
        query = f"""
            INSERT INTO serafima.gate_grade_class (grade_value, gate, project_id)
            VALUES ({to_upsert.grade_value}, '{to_upsert.gate}', {to_upsert.project.id})
            ON CONFLICT (project_id)
            DO UPDATE SET
            grade_value = {to_upsert.grade_value},
            gate = '{to_upsert.gate}',
            project_id = {to_upsert.project.id};
        """
        try:
            self.session.execute(text(query))
            self.session.flush()
        except IntegrityError as exc:
            raise GateGradeDataError(str(exc.orig))
