from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.config import settings
from app.core.exceptions import register_exception_handlers
from app.api.v1.routers import health
from app.db.database import engine

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    yield
    # Shutdown logic
    await engine.dispose()

def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.PROJECT_NAME,
        version=settings.VERSION,
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"], 
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    register_exception_handlers(app)

    app.include_router(health.router, prefix=settings.API_V1_STR)
    
    # Phase 6: Core Content Routers
    from app.api.v1.routers import raags, taals, instruments, artists, search
    app.include_router(raags.router, prefix=f"{settings.API_V1_STR}/raags", tags=["Raags"])
    app.include_router(taals.router, prefix=f"{settings.API_V1_STR}/taals", tags=["Taals"])
    app.include_router(instruments.router, prefix=f"{settings.API_V1_STR}/instruments", tags=["Instruments"])
    app.include_router(artists.router, prefix=f"{settings.API_V1_STR}/artists", tags=["Artists"])
    
    # Phase 8: Search
    app.include_router(search.router, prefix=f"{settings.API_V1_STR}/search", tags=["Search"])
    
    # Phase 9: Favorites
    from app.api.v1.routers import favorites
    app.include_router(favorites.router, prefix=f"{settings.API_V1_STR}/favorites", tags=["Favorites"])

    # Phase 10: AI Guru
    from app.api.v1.routers import ai
    app.include_router(ai.router, prefix=f"{settings.API_V1_STR}/ai", tags=["AI Guru"])

    return app

app = create_app()
