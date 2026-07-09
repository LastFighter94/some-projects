import os
from pathlib import Path
from tempfile import SpooledTemporaryFile


def delete_file(file_path: str):
    path = Path(file_path)
    if path.exists():
        path.unlink()


def sync_save_file(file_path: str, file: SpooledTemporaryFile):
    path = Path(file_path)
    path.parent.mkdir(parents=True, exist_ok=True)

    with open(path, "wb") as out_file:
        file.seek(0)
        content = file.read()
        out_file.write(content)


def sync_path_exists(path: Path | str) -> bool:
    try:
        os.stat(str(path))
    except OSError:
        return False
    except ValueError:
        # Non-encodable path
        return False
    return True
