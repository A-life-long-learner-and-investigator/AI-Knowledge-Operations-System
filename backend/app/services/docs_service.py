from app.db.sqlite import get_conn
from app.db.chroma import collection


# ---------------------------
# GET ALL DOCS
# ---------------------------
def list_docs():
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("SELECT doc_id, source, created_at, num_chunks FROM documents")
    rows = cur.fetchall()

    conn.close()

    return [
        {
            "doc_id": r[0],
            "source": r[1],
            "created_at": r[2],
            "num_chunks": r[3]
        }
        for r in rows
    ]


# ---------------------------
# GET DOC BY ID
# ---------------------------
def get_doc(doc_id: str):
    results = collection.get(
        where={"doc_id": doc_id},
        include=["documents", "metadatas"]
    )

    docs = results.get("documents", [])
    metas = results.get("metadatas", [])

    chunks = [
        {
            "text": d,
            "chunk_index": m.get("chunk_index"),
            "source": m.get("source")
        }
        for d, m in zip(docs, metas)
    ]

    return {
        "doc_id": doc_id,
        "chunks": chunks,
        "num_chunks": len(chunks)
    }


# ---------------------------
# DELETE DOC
# ---------------------------
def delete_doc(doc_id: str):
    # 1. delete from sqlite
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("DELETE FROM documents WHERE doc_id = ?", (doc_id,))
    conn.commit()
    conn.close()

    # 2. delete from chroma
    collection.delete(where={"doc_id": doc_id})

    return {"status": "deleted", "doc_id": doc_id}