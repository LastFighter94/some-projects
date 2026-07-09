from __future__ import annotations

from typing import TYPE_CHECKING

from transitions import Machine
from transitions import MachineError

from commands import DomainCommand
from commands.gate_grade import UpdateGateGradeCommand
from commands.gate_history import CreateGateHistoryCommand
from commands.project import CreateProjectChecklistCommand
from commands.project import UpdateProjectCommand
from database.unit_of_work import SyncUnitOfWork
from enums.project_gate import ProjectGate
from schemas.projects.gate_grade import GateGradeUpsert
from schemas.projects.gate_history import GateHistoryCreate


if TYPE_CHECKING:
    from models.projects.checklists import ChecklistModel
    from models.projects.projects import ProjectModel


def sync_get_grade_calc_checklists(
    uow: SyncUnitOfWork, project: ProjectModel
) -> list[ChecklistModel]:
    all_active_checklists = set(
        uow.checklists.get_all_active_checklists_for_previos_gates(project.gate)
    )
    all_project_checklist = set(
        uow.projects_checklists.get_checklists_by_project_id(project.id)
    )

    to_check_set = all_active_checklists - all_project_checklist
    grade_calc_checklists = []
    for item in to_check_set:
        grade_calc_checklists.append(
            uow.checklists.get_by_id(item, with_checkpoints=True)
        )
    return grade_calc_checklists


class ProjectGateStateMachine:
    states = [gate for gate in ProjectGate]

    def __init__(
        self,
        project: ProjectModel,
        active_checklist: ChecklistModel | None = None,
        previos_checklist: ChecklistModel | None = None,
        un_passport_file_id: int | None = None,
        gate_history: GateHistoryCreate | None = None,
        grade_calc_checklists: list[ChecklistModel] = [],
    ):
        self.project = project
        self.active_checklist = active_checklist
        self.un_passport_file_id = un_passport_file_id
        self.transition_made = False
        self.gate_history = gate_history
        self.previos_checklist = previos_checklist
        self.grade_calc_checklists = grade_calc_checklists

        self.machine = Machine(
            model=self,
            states=self.states,
            initial=self.project.gate,
        )
        self.machine.add_transition(
            trigger="advance_to_2_gate",
            source=ProjectGate.ONE,
            dest=ProjectGate.TWO,
            conditions="check_un_passport_file_id",
        )
        self.machine.add_ordered_transitions(
            loop=False,
            states=self.states[1:],
            conditions="check_active_checklist_closure",
        )

    def advance_to_next_gate(self) -> list[DomainCommand]:
        if self.transition_made:
            raise MachineError("the transition has already been made")

        commands = []

        if self.state == ProjectGate.ONE:
            self.advance_to_2_gate()
            self.project.un_passport_file_id = self.un_passport_file_id
        else:
            # Переход проекта в автоматическом режиме
            # после проверки чекпоинтов добавляем историю с признаком is_auto_mode
            if not self.gate_history and self.previos_checklist:
                gate_history = GateHistoryCreate(
                    project=self.project,
                    project_id=self.project.id,
                    checklist=self.previos_checklist,
                    checklist_id=self.previos_checklist.id,
                    gate=self.project.gate,
                    is_auto_mode=True,
                )
                self.gate_history = gate_history

            self.next_state()
            commands.append(
                CreateProjectChecklistCommand(
                    project_id=self.project.id, checklist_id=self.active_checklist.id
                )
            )

        gate_grade = self.calculate_gate_grade(self.project, self.state)
        self.project.gate = self.state
        self.transition_made = True

        commands.append(CreateGateHistoryCommand(to_create=self.gate_history))
        commands.append(UpdateProjectCommand(project=self.project))
        commands.append(UpdateGateGradeCommand(to_upsert=gate_grade))

        return commands

    def check_active_checklist_closure(self):
        msg = "Transition conditions are not met"

        if self.active_checklist is None:
            raise MachineError(msg)

        if not self.active_checklist.checkpoints:
            raise MachineError(msg)

        # Передана история, которая создалась вручную с загрузкой документа
        # пользователем при принудительном переходе проекта на следующий гейт
        # В этом случае checkpoint`ы могут быть открытыми
        if self.gate_history and not self.gate_history.is_auto_mode:
            return True

        checklist_checkpoint_ids_set = {x.id for x in self.active_checklist.checkpoints}
        project_checkpoint_ids_set = {x.id for x in self.project.checkpoints}

        if checklist_checkpoint_ids_set - project_checkpoint_ids_set:
            raise MachineError(msg)

        return True

    def check_un_passport_file_id(self):
        if self.un_passport_file_id is None:
            raise MachineError(
                "To go to the second gate, there must be a un_passport_file_id"
            )
        return True

    def calculate_gate_grade(
        self, project, new_gate: ProjectGate
    ) -> GateGradeUpsert | None:
        min_gate = new_gate
        project_checkpoint_ids_set = {x.id for x in self.project.checkpoints}

        for checklist in self.grade_calc_checklists:
            checklist_checkpoint_ids_set = {x.id for x in checklist.checkpoints}
            if checklist_checkpoint_ids_set - project_checkpoint_ids_set:
                gate = checklist.gate
                if int(gate.value) < int(min_gate.value):
                    min_gate = gate

        min_value = 6 - int(min_gate.value)

        return GateGradeUpsert(
            grade_value=min_value, gate=min_gate, project=self.project
        )
