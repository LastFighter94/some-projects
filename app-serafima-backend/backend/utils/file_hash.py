import hashlib
from tempfile import SpooledTemporaryFile


def hash_temp_file(temp_file: SpooledTemporaryFile):
    hasher = hashlib.md5()
    blocksize = 65536

    temp_file.seek(0)

    buf = temp_file.read(blocksize)
    while len(buf) > 0:
        hasher.update(buf)
        buf = temp_file.read(blocksize)

    temp_file.seek(0)
    return hasher.hexdigest()
