from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.products import router as product_router
from app.api.auth import router as auth_router
from app.api.analysis import router as analysis_router
from app.api.sentiment import router as sentiment_router
from app.api.analytics import router as analytics_router
from app.api.chatbot import router as chatbot_router
from app.database.init_db import init_db
from app.api.face import router as face_router

app = FastAPI(
    title="Smart Retail AI API",
    version="1.0.0"
)

# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Routers
# -----------------------------
app.include_router(auth_router)
app.include_router(product_router)
app.include_router(analysis_router)
app.include_router(sentiment_router)
app.include_router(analytics_router)
app.include_router(chatbot_router)
app.include_router(face_router)

# -----------------------------
# Startup
# -----------------------------
@app.on_event("startup")
def startup():
    init_db()


# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/")
def root():
    return {
        "message": "Smart Retail AI Backend Running 🚀"
    }


# -----------------------------
# Health Check
# -----------------------------
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }