import pytest
from factories import ChecklistFactory
from factories import CheckpointFactory
from factories import ProjectFactory
from transitions import MachineError

from enums.checklist_state import ChecklistState
from enums.project_gate import ProjectGate
from state_machines.project_gate import CreateProjectChecklistCommand
from state_machines.project_gate import ProjectGateStateMachine
from state_machines.project_gate import UpdateProjectCommand


def test_transition_gate_1_to_gate_2__true():
    # Arrange
    project = ProjectFactory.build(gate=ProjectGate.ONE)
    machine = ProjectGateStateMachine(project=project, un_passport_file_id=1)

    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.TWO
    assert project.gate == ProjectGate.TWO

    assert len(commands) == 3

    update_project_command = commands[1]

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project


def test_transition_gate_2_to_gate_3__true():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.TWO)
    project.checkpoints = checkpoints

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.THREE
    assert project.gate == ProjectGate.THREE

    assert len(commands) == 4

    create_project_checklist_command, _, update_project_command, _ = commands

    assert isinstance(create_project_checklist_command, CreateProjectChecklistCommand)
    assert create_project_checklist_command.project_id == project.id
    assert create_project_checklist_command.checklist_id == active_checklist.id

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project


def test_transition_gate_2_to_gate_3__false__not_enough_checkpoints():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.TWO)
    project.checkpoints = checkpoints[1:]

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_2_to_gate_3__false__missing_checklist():
    # Arrange
    checkpoints = [CheckpointFactory.build()]
    project = ProjectFactory.build(gate=ProjectGate.TWO)
    project.checkpoints = checkpoints
    machine = ProjectGateStateMachine(project=project)

    # Act
    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_3_to_gate_4__true():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.THREE)
    project.checkpoints = checkpoints

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )
    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.FOUR
    assert project.gate == ProjectGate.FOUR

    assert len(commands) == 4

    create_project_checklist_command, _, update_project_command, _ = commands

    assert isinstance(create_project_checklist_command, CreateProjectChecklistCommand)
    assert create_project_checklist_command.project_id == project.id
    assert create_project_checklist_command.checklist_id == active_checklist.id

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project


def test_transition_gate_3_to_gate_4__false__not_enough_checkpoints():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.THREE)
    project.checkpoints = checkpoints[1:]

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_3_to_gate_4__false__missing_checklist():
    checkpoints = [CheckpointFactory.build()]
    project = ProjectFactory.build(gate=ProjectGate.THREE)
    project.checkpoints = checkpoints
    machine = ProjectGateStateMachine(project=project)

    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_4_to_gate_5__true():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.FOUR)
    project.checkpoints = checkpoints

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.FIVE
    assert project.gate == ProjectGate.FIVE

    assert len(commands) == 4

    create_project_checklist_command, _, update_project_command, _ = commands

    assert isinstance(create_project_checklist_command, CreateProjectChecklistCommand)
    assert create_project_checklist_command.project_id == project.id
    assert create_project_checklist_command.checklist_id == active_checklist.id

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project


def test_transition_gate_4_to_gate_5__false__not_enough_checkpoints():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.FOUR)
    project.checkpoints = checkpoints[1:]

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_4_to_gate_5___false__missing_checklist():
    checkpoints = [CheckpointFactory.build()]
    project = ProjectFactory.build(gate=ProjectGate.FOUR)
    project.checkpoints = checkpoints
    machine = ProjectGateStateMachine(project=project)

    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_5_to_gate_6__true():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.FIVE)
    project.checkpoints = checkpoints

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.SIX
    assert project.gate == ProjectGate.SIX

    assert len(commands) == 4

    create_project_checklist_command, _, update_project_command, _ = commands

    assert isinstance(create_project_checklist_command, CreateProjectChecklistCommand)
    assert create_project_checklist_command.project_id == project.id
    assert create_project_checklist_command.checklist_id == active_checklist.id

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project


def test_transition_gate_5_to_gate_6__false__not_enough_checkpoints():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.FIVE)
    project.checkpoints = checkpoints[1:]

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_5_to_gate_6___false__missing_checklist():
    checkpoints = [CheckpointFactory.build()]
    project = ProjectFactory.build(gate=ProjectGate.FIVE)
    project.checkpoints = checkpoints
    machine = ProjectGateStateMachine(project=project)

    with pytest.raises(MachineError):
        machine.advance_to_next_gate()


def test_transition_gate_there_more_checkpoints_in_project_than_in_checklist():
    # Arrange
    checkpoints = [CheckpointFactory.build(), CheckpointFactory.build()]

    project = ProjectFactory.build(gate=ProjectGate.FIVE)
    project.checkpoints = checkpoints + [CheckpointFactory.build()]

    active_checklist = ChecklistFactory.build(state=ChecklistState.ACTIVE)
    active_checklist.checkpoints = checkpoints

    machine = ProjectGateStateMachine(
        project=project, active_checklist=active_checklist
    )

    # Act
    commands = machine.advance_to_next_gate()

    # Assert
    assert machine.state == ProjectGate.SIX
    assert project.gate == ProjectGate.SIX

    assert len(commands) == 4

    create_project_checklist_command, _, update_project_command, _ = commands

    assert isinstance(create_project_checklist_command, CreateProjectChecklistCommand)
    assert create_project_checklist_command.project_id == project.id
    assert create_project_checklist_command.checklist_id == active_checklist.id

    assert isinstance(update_project_command, UpdateProjectCommand)
    assert update_project_command.project == project
