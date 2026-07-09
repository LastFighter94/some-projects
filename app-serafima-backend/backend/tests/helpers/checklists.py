from models.projects.checklists import ChecklistModel


def assert_checklist_model_and_checklist_data(expected: ChecklistModel, fact: dict):
    assert expected.id == fact["id"]
    assert expected.gate == fact["gate"]
    assert expected.name == fact["name"]
    assert expected.description == fact["description"]
    assert expected.state == fact["state"]
