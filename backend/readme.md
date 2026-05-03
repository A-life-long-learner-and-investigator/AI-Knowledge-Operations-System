# 🧠 Knowledge Intelligence System (RAG + Insights Engine)

A modular backend system for **document ingestion, semantic search, AI Q&A, and insight generation**.

It combines:
- Retrieval-Augmented Generation (RAG)
- Vector search (ChromaDB)
- Structured metadata storage (SQLite)
- Basic AI-driven insights
- Subscription-based knowledge alerts (MVP)

---

# 🚀 Features

## 📥 Document Ingestion
- Upload files (text-based)
- Automatic chunking (sentence-based)
- Local file storage per document
- Deduplication using file hash
- Versioning per filename

---

## 🔍 Hybrid Search Engine
- Semantic search (ChromaDB embeddings)
- Keyword search (BM25)
- Hybrid retrieval mode
- Optional reranking layer

---

## 🤖 AI Question Answering (RAG)
- Query rewriting (optional)
- Context retrieval from vector DB
- Reranking of results
- LLM-based answer generation (Gemini)
- Source-backed responses

---

## 🧠 Document Insights Layer
Each document generates:

### 📌 Labels
- Word frequency-based topic extraction

### ❓ Questions
- Static template-based question generation

### 📝 Summary
- Lightweight heuristic bullet summary (MVP)

---

## 🔔 Subscription System (MVP)
Users can subscribe to questions like:
- "refund policy"
- "pricing details"

System matches new documents using:
- Keyword overlap (current MVP)

Stores:
- subscription matches
- document triggers

---

# ⚠️ Current Limitations

## 🧩 Intelligence Limitations
- Subscriptions are keyword-based (not semantic)
- Summaries are heuristic (not LLM-based)
- No cross-document reasoning

---

## ⚙️ System Limitations
- No async processing (fully synchronous pipeline)
- No background workers (Celery/Redis not used)
- Limited file parsing (text-first system)

---

## 🔔 Notification Limitations
- No real-time alerts
- No email/webhook integration
- Matches stored only in database

---

## 🖥️ Product Limitations
- No frontend/dashboard
- APIs only (no visualization layer)

---

# 🚀 Future Roadmap

## Phase 1 — Intelligence Upgrade
- Semantic subscriptions (embedding-based matching)
- LLM-powered summaries
- Improved insight generation (chunk + doc level)

---

## Phase 2 — Event System
- Real-time notifications (WebSocket)
- Email / webhook alerts
- Subscription dashboard API

---

## Phase 3 — Scalability
- Async ingestion (Celery + Redis)
- Background processing pipeline
- Batch embedding updates

---

## Phase 4 — Advanced AI Layer
- Cross-document reasoning
- Trend detection across corpus
- Knowledge graph layer
- Auto-clustering of documents

---

# 🧠 System Philosophy

This system is designed to evolve from:

> "Search & Retrieval Tool"
to
> "Personal Knowledge Intelligence Engine"

---

# 📊 System Architecture

```mermaid
flowchart TD

A[File Upload] --> B[File Storage]
B --> C[Text Extraction]
C --> D[Chunking]

D --> E[ChromaDB Vector Store]
D --> F[SQLite Metadata Store]

E --> G[Semantic Retrieval]
F --> G

G --> H[Reranker]
H --> I[LLM (Gemini)]
I --> J[Final Answer]

D --> K[Insight Engine]
K --> K1[Labels]
K --> K2[Questions]
K --> K3[Summary]

D --> L[Subscription Matcher]
L --> M[Subscription Matches DB]

M --> N[Future: Notifications Layer]