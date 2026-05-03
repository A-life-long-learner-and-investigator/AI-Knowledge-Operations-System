import os
import hashlib
import shutil

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")


def save_file(file_bytes: bytes, doc_id: str, filename: str):
    doc_folder = os.path.join(UPLOAD_DIR, doc_id)
    os.makedirs(doc_folder, exist_ok=True)

    file_path = os.path.join(doc_folder, filename)

    with open(file_path, "wb") as f:
        f.write(file_bytes)

    return file_path


def get_file_path(doc_id: str, filename: str):
    return os.path.join(UPLOAD_DIR, doc_id, filename)


def delete_file(doc_id: str):
    folder = os.path.join(UPLOAD_DIR, doc_id)
    if os.path.exists(folder):
        shutil.rmtree(folder)


def compute_hash(file_bytes: bytes):
    return hashlib.sha256(file_bytes).hexdigest()