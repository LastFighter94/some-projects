from tempfile import SpooledTemporaryFile

import pytest

from utils.file_crud import sync_save_file


def test_save_file(tmp_path):
    """Тест сохранения файла."""

    # Arrange
    temp_file_content = b"Test content"
    temp_file = SpooledTemporaryFile()
    temp_file.write(temp_file_content)
    temp_file.seek(0)
    file_path = tmp_path / "test.txt"

    # Act
    sync_save_file(str(file_path), temp_file)

    # Assert
    # Проверка существования файла
    assert file_path.exists()

    # Проверка содержания файла
    with open(file_path, "rb") as f:
        content = f.read()
        assert content == temp_file_content


def test_save_file_fail_due_to_non_existent_directory(tmp_path):
    """Тест сохранения файла в несуществующую директорию."""

    # Arrange
    temp_file_content = b"Test content"
    temp_file = SpooledTemporaryFile()
    temp_file.write(temp_file_content)
    temp_file.seek(0)
    non_existent_path = tmp_path / "non_existent_directory"

    # Проверка, что директория для сохранения файла не существует
    assert not non_existent_path.exists()

    file_path = non_existent_path / "test.txt"

    # Act
    sync_save_file(str(file_path), temp_file)

    # Assert
    # Проверка существования файла
    assert file_path.exists()

    # Проверка содержания файла
    with open(file_path, "rb") as f:
        content = f.read()
        assert content == temp_file_content


def test_save_file_fail_due_to_permission(tmp_path):
    """Тест сохранения файла в директорию для которой отсутствуют права для записи."""

    # Arrange
    temp_file_content = b"Test content"
    temp_file = SpooledTemporaryFile()
    temp_file.write(temp_file_content)
    temp_file.seek(0)

    restricted_path = tmp_path / "restricted"
    restricted_path.mkdir()
    restricted_path.chmod(0o000)

    file_path = restricted_path / "test.txt"

    try:
        # Act & Assert
        with pytest.raises(PermissionError):
            sync_save_file(str(file_path), temp_file)
    finally:
        # Restore permissions to allow pytest cleanup
        restricted_path.chmod(0o700)
