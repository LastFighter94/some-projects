from dataclasses import dataclass

from transitions import MachineError

from database.unit_of_work import SyncUnitOfWorkManager
from exceptions.api import ChecklistNotFound
from exceptions.api import FailedToActivate
from schemas.projects.checklist import (
    SingleChecklistResponse,
)
from state_machines.checklist import ChecklistStateMachine
from state_machines.project_gate import ProjectGateStateMachine
from state_machines.project_gate import sync_get_grade_calc_checklists


@dataclass
class ActivateChecklistUseCase:
    checklist_id: int
    uow_manager: SyncUnitOfWorkManager

    def __call__(self) -> SingleChecklistResponse:
        with self.uow_manager as uow:
            checklist = uow.checklists.get_by_id(
                self.checklist_id, with_checkpoints=True
            )
            if checklist is None:
                raise ChecklistNotFound

            # Для истории нужно получить предыдущий активный чек-лист
            previos_checklist = uow.checklists.get_for_previos_gate(
                current_gate=checklist.gate,
                is_active=True,
            )

            checklist_sm = ChecklistStateMachine(checklist)
            try:
                commands = checklist_sm.make_active()
            except MachineError:
                raise FailedToActivate

            for command in commands:
                command.execute(uow=uow)

            target_projects_ids = (
                uow.projects_checkpoints.get_project_that_have_all_checkpoints(
                    checkpoint_ids=[x.id for x in checklist.checkpoints]
                )
            )

            # TODO убрать цикл
            all_commands = []

            for project_id in target_projects_ids:
                project_with_checkpoints = uow.projects.get_by_id(
                    project_id, with_checkpoints=True
                )

                project_gate_state_machine = ProjectGateStateMachine(
                    project=project_with_checkpoints,
                    active_checklist=checklist,
                    previos_checklist=previos_checklist,
                    grade_calc_checklists=sync_get_grade_calc_checklists(
                        uow, project_with_checkpoints
                    ),
                )
                try:
                    commands = project_gate_state_machine.advance_to_next_gate()
                except MachineError:
                    pass
                else:
                    all_commands.extend(commands)

            for command in all_commands:
                command.execute(uow=uow)
