from app.db.chroma import collection
from app.db.sqlite import get_conn
from app.services.file_storage import save_file, compute_hash
from app.services.insights_engine import process_document_insights

import uuid
import re
from datetime import datetime


# ---------------------------
# CLEAN TEXT
# ---------------------------
def clean_text(text: str):
    text = text.replace("\n", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


# ---------------------------
# CHUNKING (sentence-based)
# ---------------------------
def chunk_by_sentences(text: str, size: int = 5, overlap: int = 2):
    sentences = re.split(r"(?<=[.!?]) +", text)

    chunks = []
    step = max(1, size - overlap)

    for i in range(0, len(sentences), step):
        chunk = " ".join(sentences[i:i + size]).strip()
        if chunk:
            chunks.append(chunk)

    return chunks


# ---------------------------
# DB HELPERS
# ---------------------------
def get_existing_by_hash(file_hash):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute(
        "SELECT doc_id FROM documents WHERE file_hash = ?",
        (file_hash,)
    )

    row = cur.fetchone()
    conn.close()

    return row


def get_latest_version(filename):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute(
        "SELECT MAX(version) FROM documents WHERE source = ?",
        (filename,)
    )

    row = cur.fetchone()
    conn.close()

    return row[0] or 0


# ---------------------------
# STORE METADATA
# ---------------------------
def store_document_metadata(doc_id, source, file_path, num_chunks, file_hash, version):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO documents
        (doc_id, source, created_at, num_chunks, file_path, file_hash, version)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        doc_id,
        source,
        datetime.utcnow().isoformat(),
        num_chunks,
        file_path,
        file_hash,
        version
    ))

    conn.commit()
    conn.close()


# ---------------------------
# STORE CHUNKS IN CHROMA
# ---------------------------
def store_chunks(chunks, source, doc_id):

    ids = []
    metadatas = []

    for i, chunk in enumerate(chunks):
        ids.append(str(uuid.uuid4()))
        metadatas.append({
            "source": source,
            "doc_id": doc_id,
            "chunk_index": i
        })

    collection.add(
        documents=chunks,
        metadatas=metadatas,
        ids=ids
    )


# ---------------------------
# MAIN INGESTION PIPELINE
# ---------------------------
def ingest_file(file_bytes: bytes, filename: str, source="upload"):

    if not file_bytes:
        return {"error": "empty file"}

    # ---------------------------
    # HASH (deduplication)
    # ---------------------------
    file_hash = compute_hash(file_bytes)

    existing = get_existing_by_hash(file_hash)

    if existing:
        return {
            "status": "duplicate",
            "doc_id": existing[0],
            "message": "File already exists"
        }

    # ---------------------------
    # VERSIONING
    # ---------------------------
    version = get_latest_version(filename) + 1

    doc_id = str(uuid.uuid4())

    # ---------------------------
    # SAVE FILE LOCALLY
    # ---------------------------
    file_path = save_file(file_bytes, doc_id, filename)

    # ---------------------------
    # TEXT EXTRACTION (CURRENT: TXT ONLY)
    # ---------------------------
    try:
        text = file_bytes.decode("utf-8", errors="ignore")
    except Exception:
        text = ""

    text = clean_text(text)

    if not text:
        return {
            "status": "error",
            "message": "Could not extract text from file"
        }

    # ---------------------------
    # CHUNKING
    # ---------------------------
    chunks = chunk_by_sentences(text)

    # ---------------------------
    # STORE VECTOR CHUNKS
    # ---------------------------
    store_chunks(chunks, source=filename, doc_id=doc_id)

    # ---------------------------
    # STORE METADATA
    # ---------------------------
    store_document_metadata(
        doc_id=doc_id,
        source=filename,
        file_path=file_path,
        num_chunks=len(chunks),
        file_hash=file_hash,
        version=version
    )

    # ---------------------------
    # INSIGHTS ENGINE
    # ---------------------------
    process_document_insights(doc_id, text)

    # ---------------------------
    # RESPONSE (FRONTEND FRIENDLY)
    # ---------------------------
    return {
        "status": "stored",
        "doc_id": doc_id,
        "name": filename,
        "version": version,
        "chunks": len(chunks)
    }