from dataclasses import dataclass
from datetime import datetime
from typing import Iterable
from typing import Optional

from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.orm import Session

from enums.project_gate import ProjectGate
from exceptions.api import ChecklistDataError
from models import ChecklistModel
from models import ChecklistState
from models import CheckpointModel


@dataclass
class SyncChecklistsRepository:
    session: Session

    def create(
        self,
        gate: ProjectGate,
        name: str,
        description: str,
        state: str,
    ) -> ChecklistModel:
        try:
            new_obj = ChecklistModel(
                gate=gate,
                name=name,
                description=description,
                state=state,
            )
            self.session.add(new_obj)
            self.session.flush()
        except Exception as exc:
            raise ChecklistDataError(str(exc))

        return new_obj

    def update(self, checklist: ChecklistModel) -> None:
        try:
            checklist.updated_at = datetime.now()
            self.session.add(checklist)
            self.session.flush()
        except Exception as exc:
            raise ChecklistDataError(str(exc))

    def update_batch(self, checklists: Iterable[ChecklistModel]) -> None:
        try:
            for checklist in checklists:
                self.session.add(checklist)
            self.session.flush()
        except Exception as exc:
            raise ChecklistDataError(str(exc))

    def get_all(
        self,
        gate: ProjectGate | None = None,
        state: ChecklistState | None = None,
        with_checkpoints: bool = False,
    ) -> list[ChecklistModel]:
        stmt = select(ChecklistModel)

        if gate is not None:
            stmt = stmt.where(ChecklistModel.gate == gate)

        if state is not None:
            stmt = stmt.where(ChecklistModel.state == state)

        if with_checkpoints:
            stmt = stmt.options(selectinload(ChecklistModel.checkpoints))

        objs = self.session.scalars(stmt).all()
        return objs

    def get_by_id(
        self, checklist_id: int, with_checkpoints: bool = False
    ) -> Optional[ChecklistModel]:
        stmt = select(ChecklistModel).where(ChecklistModel.id == checklist_id)

        if with_checkpoints:
            stmt = stmt.options(selectinload(ChecklistModel.checkpoints))

        obj = self.session.execute(stmt).unique().scalar_one_or_none()
        return obj

    def get_for_previos_gate(
        self,
        current_gate: ProjectGate,
        is_active: bool = True,
        with_checkpoints: bool = False,
    ) -> Optional[ChecklistModel]:
        if current_gate == ProjectGate.ONE:
            previos_gate = None
        elif current_gate == ProjectGate.TWO:
            previos_gate = ProjectGate.ONE
        elif current_gate == ProjectGate.THREE:
            previos_gate = ProjectGate.TWO
        elif current_gate == ProjectGate.FOUR:
            previos_gate = ProjectGate.THREE
        elif current_gate == ProjectGate.FIVE:
            previos_gate = ProjectGate.FOUR
        elif current_gate == ProjectGate.SIX:
            previos_gate = ProjectGate.FIVE

        if not previos_gate:
            return None

        stmt = select(ChecklistModel).where(ChecklistModel.gate == previos_gate)

        if is_active:
            stmt = stmt.where(ChecklistModel.state == ChecklistState.ACTIVE)

        if with_checkpoints:
            stmt = stmt.options(selectinload(ChecklistModel.checkpoints))

        obj = self.session.execute(stmt).unique().scalar_one_or_none()
        return obj

    def get_all_active_checklists_for_previos_gates(
        self, current_gate: ProjectGate
    ) -> list[int]:
        gates_list = [str(item) for item in range(1, int(current_gate.value) + 1)]

        stmt = select(ChecklistModel.id).where(
            ChecklistModel.gate.in_(gates_list),
            ChecklistModel.state == ChecklistState.ACTIVE,
        )

        result = []
        for item in self.session.execute(stmt).all():
            result.append(item[0])
        return result

    def add_checkpoints(
        self, checklist: ChecklistModel, checkpoints: Iterable[CheckpointModel]
    ) -> None:
        for checkpoint in checkpoints:
            checklist.checkpoints.append(checkpoint)
        self.session.flush()

    def remove_checkpoints(
        self, checklist: ChecklistModel, checkpoints: Iterable[CheckpointModel]
    ) -> None:
        for checkpoint in checkpoints:
            checklist.checkpoints.remove(checkpoint)
        self.session.flush()
