from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models  # noqa: F401  (daftar jadual)
from .config import settings
from .db import Base, engine
from .routers import agents, commission, knowledge, members


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Papa-Project Komuniti API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_origin_regex=r"chrome-extension://[a-p]{32}",
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)

app.include_router(members.router)
app.include_router(knowledge.router)
app.include_router(agents.router)
app.include_router(commission.router)


@app.get("/api/health")
def health():
    enabled = settings.ai_provider.lower() == "ollama" or (
        settings.ai_provider.lower() == "anthropic" and bool(settings.anthropic_api_key)
    )
    return {"status": "ok", "ai_enabled": enabled, "ai_provider": settings.ai_provider}
