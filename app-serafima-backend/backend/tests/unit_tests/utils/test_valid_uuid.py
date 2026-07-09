import pytest

from utils.valid_uuid import is_valid_uuid


@pytest.mark.parametrize(
    "input_string,expected",
    [
        ("6c5ff894-ae64-4849-975c-babfc5c35b3b", True),
        ("12345678", False),
        ("some_text", False),
        ("", False),
    ],
)
def test_is_valid_uuid(input_string, expected):
    assert is_valid_uuid(input_string) == expected
