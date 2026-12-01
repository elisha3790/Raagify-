from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import AsyncSessionLocal
from app.schemas.search import SearchResponse
from app.services.search import search_service
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

async def get_db():
    async with AsyncSessionLocal() as session:
        yield session

@router.get("", response_model=SearchResponse)
async def search(
    q: str = Query(..., description="Search query string"),
    limit: int = Query(10, description="Max results per category"),
    db: AsyncSession = Depends(get_db)
):
    try:
        if not q or len(q.strip()) < 2:
            raise HTTPException(status_code=400, detail="Query must be at least 2 characters long")
            
        return await search_service.execute_search(db, q, limit)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Search failed: {e}")
        raise HTTPException(status_code=500, detail="An error occurred while executing the search")
