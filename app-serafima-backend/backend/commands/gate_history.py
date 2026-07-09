from dataclasses import dataclass

from commands import DomainCommand
from database.unit_of_work import SyncUnitOfWork
from schemas.projects.gate_history import GateHistoryCreate


@dataclass
class CreateGateHistoryCommand(DomainCommand):
    to_create: GateHistoryCreate

    def execute(self, *, uow: SyncUnitOfWork, **kwargs):
        if not self.to_create:
            return
        uow.gates_history_grade.create_history(to_create=self.to_create)
