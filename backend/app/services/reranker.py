from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")


def cosine(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


def rerank(query: str, chunks: list, top_k: int = 5):

    if not chunks:
        return []

    query_emb = model.encode(query)

    scored = []

    for chunk in chunks:
        chunk_emb = model.encode(chunk["text"])
        score = cosine(query_emb, chunk_emb)
        scored.append((score, chunk))

    scored.sort(key=lambda x: x[0], reverse=True)

    return [c[1] for c in scored[:top_k]]