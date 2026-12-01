"""
GET  /api/v1/favorites         — List the current user's favorites, grouped by type
POST /api/v1/favorites         — Add a new favorite
DELETE /api/v1/favorites/{entity_type}/{entity_id} — Remove a specific favorite
GET  /api/v1/favorites/check/{entity_type}/{entity_id} — Check if an item is favorited
"""

import logging
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_user
from app.models.user import User
from app.schemas.favorite import FavoriteCreate, FavoriteResponse, FavoritesListResponse
from app.services.favorite import favorite_service

router = APIRouter()
logger = logging.getLogger(__name__)


@router.get("", response_model=FavoritesListResponse, summary="Get user favorites")
async def list_favorites(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Retrieve all favorited items for the current user, grouped by entity type.
    Each item is enriched with the entity's name, subtitle, description, and image.
    """
    return await favorite_service.list_favorites(db, current_user.id)


@router.post("", response_model=FavoriteResponse, status_code=201, summary="Add a favorite")
async def add_favorite(
    payload: FavoriteCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Add an item to the current user's favorites.
    
    - **entity_type**: One of `raag`, `taal`, `instrument`, `artist`
    - **entity_id**: The UUID of the entity to favorite
    
    Duplicate favorites are handled gracefully — adding the same item twice
    returns the existing favorite without error.
    """
    return await favorite_service.add_favorite(db, current_user.id, payload)


@router.delete(
    "/{entity_type}/{entity_id}",
    summary="Remove a favorite",
    status_code=200,
)
async def remove_favorite(
    entity_type: str,
    entity_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Remove an item from the current user's favorites by entity type and entity ID.
    """
    return await favorite_service.remove_favorite(db, current_user.id, entity_type, entity_id)


@router.get(
    "/check/{entity_type}/{entity_id}",
    summary="Check if an item is favorited",
)
async def check_favorite(
    entity_type: str,
    entity_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Returns `{ "is_favorited": true/false }` for a given entity.
    Used by detail screens to initialize the favorite button state.
    """
    is_fav = await favorite_service.is_favorited(db, current_user.id, entity_type, entity_id)
    return {"is_favorited": is_fav, "entity_type": entity_type, "entity_id": entity_id}
