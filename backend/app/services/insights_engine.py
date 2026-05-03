import uuid
import re
import json
from datetime import datetime
from collections import Counter
from app.db.sqlite import get_conn


# ---------------------------
# LABEL EXTRACTION (WORD CLOUD)
# ---------------------------
def extract_labels(text, top_k=10):
    words = re.findall(r"\b[a-zA-Z]{4,}\b", text.lower())

    stopwords = set([
        "this", "that", "with", "from", "have", "will",
        "your", "about", "there", "their"
    ])

    words = [w for w in words if w not in stopwords]

    freq = Counter(words)
    return [w for w, _ in freq.most_common(top_k)]


# ---------------------------
# STATIC QUESTIONS
# ---------------------------
def generate_questions():
    return [
        "What is this document about?",
        "What are the key points?",
        "What problem does this solve?",
        "What changed in this document?",
        "Who is this relevant for?"
    ]


# ---------------------------
# STATIC SUMMARY (NEW 🔥)
# ---------------------------
def generate_summary(text):
    sentences = re.split(r"(?<=[.!?]) +", text)

    bullets = []
    for s in sentences:
        s = s.strip()
        if len(s) > 25:
            bullets.append(s)
        if len(bullets) == 5:
            break

    return bullets if bullets else [text[:200]]


# ---------------------------
# STORE INSIGHT
# ---------------------------
def store_insight(doc_id, type_, content):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO insights (id, doc_id, type, content, created_at)
        VALUES (?, ?, ?, ?, ?)
    """, (
        str(uuid.uuid4()),
        doc_id,
        type_,
        json.dumps(content),
        datetime.utcnow().isoformat()
    ))

    conn.commit()
    conn.close()


# ---------------------------
# SUBSCRIPTION MATCHING (MVP)
# ---------------------------
def match_subscriptions(doc_id, text):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("SELECT id, question FROM subscriptions")
    subs = cur.fetchall()

    text_lower = text.lower()

    for sub_id, question in subs:
        q = question.lower()

        if any(word in text_lower for word in q.split()):

            cur.execute("""
                INSERT INTO subscription_matches (id, subscription_id, doc_id, matched_at)
                VALUES (?, ?, ?, ?)
            """, (
                str(uuid.uuid4()),
                sub_id,
                doc_id,
                datetime.utcnow().isoformat()
            ))

    conn.commit()
    conn.close()


# ---------------------------
# MAIN ENGINE
# ---------------------------
def process_document_insights(doc_id, text):

    # 1. labels
    labels = extract_labels(text)

    # 2. questions
    questions = generate_questions()

    # 3. summary 🔥 NEW
    summary = generate_summary(text)

    # 4. store insights
    store_insight(doc_id, "labels", labels)
    store_insight(doc_id, "questions", questions)
    store_insight(doc_id, "summary", summary)  # 🔥 NEW

    # 5. subscriptions
    match_subscriptions(doc_id, text) 