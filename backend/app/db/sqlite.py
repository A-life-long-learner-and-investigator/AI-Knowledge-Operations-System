import sqlite3

DB_PATH = "docs.db"


def get_conn():
    return sqlite3.connect(DB_PATH)


def init_db():
    conn = get_conn()
    cur = conn.cursor()

    # ---------------------------
    # DOCUMENTS
    # ---------------------------
    cur.execute("""
    CREATE TABLE IF NOT EXISTS documents (
        doc_id TEXT PRIMARY KEY,
        source TEXT,
        created_at TEXT,
        num_chunks INTEGER,
        file_path TEXT,
        file_hash TEXT,
        version INTEGER
    )
    """)

    # ---------------------------
    # INSIGHTS 🔥
    # ---------------------------
    cur.execute("""
    CREATE TABLE IF NOT EXISTS insights (
        id TEXT PRIMARY KEY,
        doc_id TEXT,
        type TEXT,
        content TEXT,
        created_at TEXT
    )
    """)

    # ---------------------------
    # SUBSCRIPTIONS 🔥
    # ---------------------------
    cur.execute("""
    CREATE TABLE IF NOT EXISTS subscriptions (
        id TEXT PRIMARY KEY,
        question TEXT,
        created_at TEXT
    )
    """)

    # ---------------------------
    # MATCHES 🔥
    # ---------------------------
    cur.execute("""
    CREATE TABLE IF NOT EXISTS subscription_matches (
        id TEXT PRIMARY KEY,
        subscription_id TEXT,
        doc_id TEXT,
        matched_at TEXT
    )
    """)

    conn.commit()
    conn.close()