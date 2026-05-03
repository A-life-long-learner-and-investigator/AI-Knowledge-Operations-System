from fastapi import APIRouter, HTTPException
from app.db.sqlite import get_conn
import json  # 🔥 NEW

router = APIRouter()


@router.get("/{doc_id}")
def get_insights(doc_id: str):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT type, content
        FROM insights
        WHERE doc_id = ?
    """, (doc_id,))

    rows = cur.fetchall()
    conn.close()

    if not rows:
        raise HTTPException(status_code=404, detail="No insights found")

    result = {}

    for t, content in rows:
        try:
            result[t] = json.loads(content)  # 🔥 FIX: convert string → real JSON
        except:
            result[t] = content  # fallback safety

    return {
        "doc_id": doc_id,
        "insights": result
    }