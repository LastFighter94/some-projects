from dataclasses import dataclass

from commands import DomainCommand
from database.unit_of_work import SyncUnitOfWork
from schemas.projects.gate_grade import GateGradeUpsert


@dataclass
class UpdateGateGradeCommand(DomainCommand):
    to_upsert: GateGradeUpsert

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        if not self.to_upsert:
            return
        uow.gates_history_grade.upsert_gate_grade(to_upsert=self.to_upsert)
