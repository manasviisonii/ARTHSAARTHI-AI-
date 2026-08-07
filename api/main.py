# api/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router as api_router

# Create FastAPI app
app = FastAPI(
    title="ArthSaarthi API",
    version="1.0"
)

# -----------------------------
# ✅ CORS FIX (IMPORTANT)
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow frontend (localhost:5173)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Include Routes
# -----------------------------
app.include_router(api_router, prefix="/api")


# -----------------------------
# Root Check
# -----------------------------
@app.get("/")
def root():
    return {"message": "ArthSaarthi Backend Running 🚀"}