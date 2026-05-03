from fastapi import APIRouter
from app.db.sqlite import get_conn
import uuid
from datetime import datetime

router = APIRouter()


# ---------------------------
# CREATE SUBSCRIPTION
# ---------------------------
@router.post("/")
def create_subscription(question: str):

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO subscriptions (id, question, created_at)
        VALUES (?, ?, ?)
    """, (
        str(uuid.uuid4()),
        question,
        datetime.utcnow().isoformat()
    ))

    conn.commit()
    conn.close()

    return {"status": "created", "question": question}


# ---------------------------
# GET ALL SUBSCRIPTIONS
# ---------------------------
@router.get("/")
def get_subscriptions():

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("SELECT id, question FROM subscriptions")
    rows = cur.fetchall()
    conn.close()

    return [
        {"id": r[0], "question": r[1]}
        for r in rows
    ]


# ---------------------------
# GET MATCHES (🔥 NEW)
# ---------------------------
@router.get("/matches")
def get_subscription_matches():

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT 
            sm.id,
            sm.subscription_id,
            s.question,
            sm.doc_id,
            sm.matched_at
        FROM subscription_matches sm
        LEFT JOIN subscriptions s
        ON sm.subscription_id = s.id
        ORDER BY sm.matched_at DESC
    """)

    rows = cur.fetchall()
    conn.close()

    return [
        {
            "match_id": r[0],
            "subscription_id": r[1],
            "question": r[2],
            "doc_id": r[3],
            "matched_at": r[4]
        }
        for r in rows
    ]