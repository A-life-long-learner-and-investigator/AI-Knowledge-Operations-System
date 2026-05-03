from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import upload, query, docs, insights, subscriptions
from app.db.sqlite import init_db

app = FastAPI(title="Knowledge System")

# ---------------------------
# CORS CONFIG
# ---------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js frontend
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------
# INIT DATABASE
# ---------------------------
@app.on_event("startup")
def startup():
    init_db()

# ---------------------------
# ROUTES
# ---------------------------
app.include_router(upload.router, prefix="/upload", tags=["Upload"])
app.include_router(query.router, prefix="/query", tags=["Query"])
app.include_router(docs.router, prefix="/docs", tags=["Docs"])

app.include_router(insights.router, prefix="/insights", tags=["Insights"])
app.include_router(subscriptions.router, prefix="/subscriptions", tags=["Subscriptions"])

# ---------------------------
# HEALTH CHECK
# ---------------------------
@app.get("/")
def root():
    return {"message": "API is running"}