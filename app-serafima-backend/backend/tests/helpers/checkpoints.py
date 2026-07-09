from models.projects.checkpoints import CheckpointModel


def assert_checkpoints_equal(
    response_checkpoints: list[dict], expected_checkpoints: list[CheckpointModel]
):
    assert len(response_checkpoints) == len(expected_checkpoints)

    for resp_checkpoint, db_checkpoint in zip(
        response_checkpoints, expected_checkpoints
    ):
        assert resp_checkpoint["id"] == db_checkpoint.id
        assert resp_checkpoint["name"] == db_checkpoint.name
        assert resp_checkpoint["description"] == db_checkpoint.description
