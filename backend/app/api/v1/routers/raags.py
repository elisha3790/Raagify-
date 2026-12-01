from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.dependencies import get_db
from app.services.content import content_service
from app.schemas.raag import RaagResponse
from app.schemas.common import PaginatedResponse, PaginationMeta

router = APIRouter()

@router.get("", response_model=PaginatedResponse[RaagResponse], summary="Get all Raags", description="Retrieve a paginated list of all Raags.")
async def get_raags(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    items, total = await content_service.get_raags(db, skip=skip, limit=limit)
    return PaginatedResponse(
        data=items,
        meta=PaginationMeta(total=total, has_more=(skip + limit) < total)
    )

@router.get("/{id}", response_model=RaagResponse, summary="Get Raag by ID", description="Retrieve detailed information about a specific Raag by its ID.")
async def get_raag(id: str, db: AsyncSession = Depends(get_db)):
    item = await content_service.get_raag_by_id(db, id)
    if not item:
        raise HTTPException(status_code=404, detail="Raag not found")
    return item
