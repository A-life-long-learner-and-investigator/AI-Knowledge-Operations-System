from app.db.chroma import collection
from app.services.query_rewriter import rewrite_query
from app.services.reranker import rerank
from app.services.llm import generate_answer
from app.services.hybrid_retrieval import bm25_search


# ---------------------------
# SEMANTIC RETRIEVAL
# ---------------------------
def retrieve_semantic(query: str, top_k: int = 5):
    results = collection.query(
        query_texts=[query],
        n_results=top_k
    )

    docs = results.get("documents", [[]])[0]
    metas = results.get("metadatas", [[]])[0]

    return [
        {
            "text": d,
            "source": m.get("source"),
            "doc_id": m.get("doc_id"),
            "chunk_index": m.get("chunk_index"),
            "type": "semantic"
        }
        for d, m in zip(docs, metas)
    ]


# ---------------------------
# KEYWORD RETRIEVAL
# ---------------------------
def retrieve_keyword(query: str, chunks: list, top_k: int = 5):
    return bm25_search(query, chunks, top_k=top_k)


# ---------------------------
# MAIN PIPELINE
# ---------------------------
def retrieve(
    query: str,
    mode: str = "hybrid",
    use_rewrite: bool = True,
    use_rerank: bool = True,
    use_llm: bool = True,
    top_k: int = 10
):
    # ---------------------------
    # 1. QUERY REWRITE (optional)
    # ---------------------------
    if use_rewrite:
        queries = rewrite_query(query)
    else:
        queries = [query]

    all_chunks = []

    # ---------------------------
    # 2. RETRIEVAL
    # ---------------------------
    if mode == "semantic":

        for q in queries:
            all_chunks.extend(retrieve_semantic(q, top_k))

    elif mode == "keyword":

        base_chunks = retrieve_semantic(query, top_k)
        all_chunks = retrieve_keyword(query, base_chunks, top_k)

    else:  # hybrid

        for q in queries:
            all_chunks.extend(retrieve_semantic(q, top_k))

        keyword_chunks = retrieve_keyword(query, all_chunks, top_k)
        all_chunks.extend(keyword_chunks)

    # ---------------------------
    # 3. DEDUP
    # ---------------------------
    seen = set()
    unique_chunks = []

    for c in all_chunks:
        if c["text"] in seen:
            continue
        seen.add(c["text"])
        unique_chunks.append(c)

    # ---------------------------
    # 4. RERANK (optional)
    # ---------------------------
    if use_rerank:
        final_chunks = rerank(query, unique_chunks, top_k=6)
    else:
        final_chunks = unique_chunks[:6]

    # ---------------------------
    # 5. LLM (optional)
    # ---------------------------
    if use_llm:
        answer = generate_answer(query, final_chunks)
    else:
        answer = None

    # ---------------------------
    # RESPONSE
    # ---------------------------
    return {
        "question": query,
        "mode": mode,
        "rewrite": use_rewrite,
        "rerank": use_rerank,
        "llm": use_llm,
        "queries_used": queries,
        "answer": answer,
        "results": final_chunks
    }