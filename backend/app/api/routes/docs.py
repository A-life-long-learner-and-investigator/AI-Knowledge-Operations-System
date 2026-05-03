from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.db.sqlite import get_conn
from app.db.chroma import collection
import os
import shutil

router = APIRouter()


# ---------------------------
# GET ALL DOCUMENTS (GROUPED)
# ---------------------------
@router.get("/")
def get_all_docs():

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT doc_id, source, version, created_at, num_chunks
        FROM documents
        ORDER BY source, version DESC
    """)

    rows = cur.fetchall()
    conn.close()

    grouped = {}

    for doc_id, source, version, created_at, num_chunks in rows:

        if source not in grouped:
            grouped[source] = []

        grouped[source].append({
            "doc_id": doc_id,
            "name": source,   # 🔥 frontend expects "name"
            "version": version,
            "created_at": created_at,
            "num_chunks": num_chunks
        })

    return grouped


# ---------------------------
# GET SINGLE DOCUMENT
# ---------------------------
@router.get("/{doc_id}")
def get_doc(doc_id: str):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT doc_id, source, version, created_at, num_chunks
        FROM documents
        WHERE doc_id = ?
    """, (doc_id,))

    row = cur.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Document not found")

    results = collection.get(where={"doc_id": doc_id})

    docs = results.get("documents", [])
    metas = results.get("metadatas", [])

    chunks = []

    for d, m in zip(docs, metas):
        chunks.append({
            "text": d,
            "chunk_index": m.get("chunk_index"),
            "source": m.get("source")
        })

    chunks.sort(key=lambda x: x["chunk_index"])

    return {
        "doc_id": row[0],
        "name": row[1],
        "version": row[2],
        "created_at": row[3],
        "num_chunks": row[4],
        "chunks": chunks
    }


# ---------------------------
# GET FILE
# ---------------------------
@router.get("/{doc_id}/file")
def get_file(doc_id: str):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("SELECT file_path FROM documents WHERE doc_id = ?", (doc_id,))
    row = cur.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = row[0]

    if not file_path or not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    return FileResponse(
        path=file_path,
        filename=os.path.basename(file_path)
    )


# ---------------------------
# DELETE DOCUMENT
# ---------------------------
@router.delete("/{doc_id}")
def delete_doc(doc_id: str):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("SELECT source FROM documents WHERE doc_id = ?", (doc_id,))
    row = cur.fetchone()

    if not row:
        raise HTTPException(status_code=404, detail="Document not found")

    source = row[0]

    cur.execute("DELETE FROM documents WHERE source = ?", (source,))
    conn.commit()
    conn.close()

    collection.delete(where={"source": source})

    return {
        "status": "deleted",
        "source": source
    }