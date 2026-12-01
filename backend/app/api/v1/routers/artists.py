from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.dependencies import get_db
from app.services.content import content_service
from app.schemas.artist import ArtistResponse
from app.schemas.common import PaginatedResponse, PaginationMeta

router = APIRouter()

@router.get("", response_model=PaginatedResponse[ArtistResponse], summary="Get all Artists", description="Retrieve a paginated list of all Artists.")
async def get_artists(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    items, total = await content_service.get_artists(db, skip=skip, limit=limit)
    return PaginatedResponse(
        data=items,
        meta=PaginationMeta(total=total, has_more=(skip + limit) < total)
    )

@router.get("/{id}", response_model=ArtistResponse, summary="Get Artist by ID", description="Retrieve detailed information about a specific Artist by its ID.")
async def get_artist(id: str, db: AsyncSession = Depends(get_db)):
    item = await content_service.get_artist_by_id(db, id)
    if not item:
        raise HTTPException(status_code=404, detail="Artist not found")
    return item
