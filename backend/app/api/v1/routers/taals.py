from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.dependencies import get_db
from app.services.content import content_service
from app.schemas.taal import TaalResponse
from app.schemas.common import PaginatedResponse, PaginationMeta

router = APIRouter()

@router.get("", response_model=PaginatedResponse[TaalResponse], summary="Get all Taals", description="Retrieve a paginated list of all Taals.")
async def get_taals(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    items, total = await content_service.get_taals(db, skip=skip, limit=limit)
    return PaginatedResponse(
        data=items,
        meta=PaginationMeta(total=total, has_more=(skip + limit) < total)
    )

@router.get("/{id}", response_model=TaalResponse, summary="Get Taal by ID", description="Retrieve detailed information about a specific Taal by its ID.")
async def get_taal(id: str, db: AsyncSession = Depends(get_db)):
    item = await content_service.get_taal_by_id(db, id)
    if not item:
        raise HTTPException(status_code=404, detail="Taal not found")
    return item
