from fastapi import APIRouter
from pydantic import BaseModel
from app.services.retrieval import retrieve

router = APIRouter()


# ---------------------------
# REQUEST MODEL
# ---------------------------
class QueryRequest(BaseModel):
    query: str
    mode: str = "hybrid"
    use_rewrite: bool = True
    use_rerank: bool = True
    use_llm: bool = True


# ---------------------------
# SINGLE FLEXIBLE ENDPOINT
# ---------------------------
@router.post("/")
def query(req: QueryRequest):
    return retrieve(
        query=req.query,
        mode=req.mode,
        use_rewrite=req.use_rewrite,
        use_rerank=req.use_rerank,
        use_llm=req.use_llm
    )