from rank_bm25 import BM25Okapi
from app.db.chroma import collection


def get_all_chunks():
    """
    Pull ALL stored documents from Chroma
    (simple version; later we optimize)
    """
    data = collection.get()

    docs = data.get("documents", [])
    metas = data.get("metadatas", [])

    chunks = []

    for d, m in zip(docs, metas):
        chunks.append({
            "text": d,
            "source": m.get("source"),
            "doc_id": m.get("doc_id"),
            "chunk_index": m.get("chunk_index")
        })

    return chunks


def bm25_search(query: str, chunks: list, top_k=10):
    tokenized_corpus = [c["text"].lower().split() for c in chunks]

    bm25 = BM25Okapi(tokenized_corpus)

    scores = bm25.get_scores(query.lower().split())

    ranked = sorted(
        zip(scores, chunks),
        key=lambda x: x[0],
        reverse=True
    )

    return [c for _, c in ranked[:top_k]]