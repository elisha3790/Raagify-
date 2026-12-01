from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.dependencies import get_db
from app.services.content import content_service
from app.schemas.instrument import InstrumentResponse
from app.schemas.common import PaginatedResponse, PaginationMeta

router = APIRouter()

@router.get("", response_model=PaginatedResponse[InstrumentResponse], summary="Get all Instruments", description="Retrieve a paginated list of all Instruments.")
async def get_instruments(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    items, total = await content_service.get_instruments(db, skip=skip, limit=limit)
    return PaginatedResponse(
        data=items,
        meta=PaginationMeta(total=total, has_more=(skip + limit) < total)
    )

@router.get("/{id}", response_model=InstrumentResponse, summary="Get Instrument by ID", description="Retrieve detailed information about a specific Instrument by its ID.")
async def get_instrument(id: str, db: AsyncSession = Depends(get_db)):
    item = await content_service.get_instrument_by_id(db, id)
    if not item:
        raise HTTPException(status_code=404, detail="Instrument not found")
    return item
