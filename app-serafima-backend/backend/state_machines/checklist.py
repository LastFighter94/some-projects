from __future__ import annotations

from typing import TYPE_CHECKING

from transitions import Machine
from transitions import MachineError

from commands.checklist import ArchiveActiveChecklistsForGateCommand
from commands.checklist import UpdateChecklistStateCommand
from enums.checklist_state import ChecklistState


if TYPE_CHECKING:
    from models.projects.checklists import ChecklistModel


class ChecklistStateMachine:
    states = [state for state in ChecklistState]

    def __init__(self, checklist: ChecklistModel):
        self.checklist = checklist

        self.machine = Machine(
            model=self,
            states=self.states,
            initial=self.checklist.state,
        )
        self.machine.add_transition(
            "activate",
            ChecklistState.DRAFT,
            ChecklistState.ACTIVE,
            conditions=["check_checklist_has_checkpoints"],
        )
        self.machine.add_transition(
            "activate", ChecklistState.ARCHIVE, ChecklistState.ACTIVE
        )
        self.machine.add_transition(
            "archive", ChecklistState.ACTIVE, ChecklistState.ARCHIVE
        )

    def make_archived(self):
        self.archive()
        self.checklist.state = self.state

        return [UpdateChecklistStateCommand(checklist=self.checklist)]

    def make_active(self):
        self.activate()
        self.checklist.state = self.state

        return [
            ArchiveActiveChecklistsForGateCommand(
                gate=self.checklist.gate, checklist_to_exclude=self.checklist
            ),
            UpdateChecklistStateCommand(checklist=self.checklist),
        ]

    def check_checklist_has_checkpoints(self):
        if not self.checklist.checkpoints:
            raise MachineError(
                "There must be at least one checkpoint to activate the checklist"
            )

        return True
