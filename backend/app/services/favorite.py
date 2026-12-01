from typing import Optional
from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.favorite import favorite_repo
from app.repositories.content import raag_repo, taal_repo, instrument_repo, artist_repo
from app.schemas.favorite import (
    FavoriteCreate,
    FavoriteResponse,
    FavoritesListResponse,
    VALID_ENTITY_TYPES,
)
from app.models.user import Favorite


def _build_response(fav: Favorite, entity: Optional[object]) -> FavoriteResponse:
    """
    Maps a raw Favorite DB row + its resolved entity into a FavoriteResponse.
    Future: can be extended to include tags, similarity scores, etc.
    """
    name = getattr(entity, "name", None)
    description = getattr(entity, "description", None) or getattr(entity, "bio", None)

    subtitle = None
    if fav.entity_type == "raag" and entity:
        subtitle = getattr(entity, "thaat", None)
        if subtitle:
            subtitle = f"{subtitle} Thaat"
    elif fav.entity_type == "taal" and entity:
        beat_count = getattr(entity, "beat_count", None)
        subtitle = f"{beat_count} Beats" if beat_count else None
    elif fav.entity_type == "instrument" and entity:
        subtitle = getattr(entity, "category", None)

    image = None
    if entity and hasattr(entity, "metadata_json"):
        image = (entity.metadata_json or {}).get("image")

    return FavoriteResponse(
        id=fav.id,
        entity_type=fav.entity_type,
        entity_id=fav.entity_id,
        name=name,
        subtitle=subtitle,
        description=description,
        image=image,
        created_at=str(fav.created_at) if fav.created_at else None,
    )


async def _resolve_entity(db: AsyncSession, entity_type: str, entity_id: str):
    """Looks up the entity by type and ID, returning None if not found."""
    repo_map = {
        "raag": raag_repo,
        "taal": taal_repo,
        "instrument": instrument_repo,
        "artist": artist_repo,
    }
    repo = repo_map.get(entity_type)
    if not repo:
        return None
    return await repo.get(db, entity_id)


class FavoriteService:
    async def list_favorites(
        self, db: AsyncSession, user_id: str
    ) -> FavoritesListResponse:
        favorites = await favorite_repo.get_user_favorites(db, user_id)

        grouped = FavoritesListResponse()
        enriched = []

        for fav in favorites:
            entity = await _resolve_entity(db, fav.entity_type, fav.entity_id)
            resp = _build_response(fav, entity)
            enriched.append((fav.entity_type, resp))

        for entity_type, resp in enriched:
            if entity_type == "raag":
                grouped.raags.append(resp)
            elif entity_type == "taal":
                grouped.taals.append(resp)
            elif entity_type == "instrument":
                grouped.instruments.append(resp)
            elif entity_type == "artist":
                grouped.artists.append(resp)

        grouped.total = len(enriched)
        return grouped

    async def add_favorite(
        self, db: AsyncSession, user_id: str, payload: FavoriteCreate
    ) -> FavoriteResponse:
        # Validate entity type
        if payload.entity_type not in VALID_ENTITY_TYPES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid entity_type. Must be one of: {sorted(VALID_ENTITY_TYPES)}",
            )

        # Validate entity exists
        entity = await _resolve_entity(db, payload.entity_type, payload.entity_id)
        if not entity:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{payload.entity_type.capitalize()} with id '{payload.entity_id}' not found.",
            )

        fav = await favorite_repo.add_favorite(
            db, user_id, payload.entity_type, payload.entity_id
        )
        return _build_response(fav, entity)

    async def remove_favorite(
        self, db: AsyncSession, user_id: str, entity_type: str, entity_id: str
    ) -> dict:
        if entity_type not in VALID_ENTITY_TYPES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid entity_type. Must be one of: {sorted(VALID_ENTITY_TYPES)}",
            )

        removed = await favorite_repo.remove_favorite(db, user_id, entity_type, entity_id)
        if not removed:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Favorite not found.",
            )
        return {"success": True, "entity_type": entity_type, "entity_id": entity_id}

    async def is_favorited(
        self, db: AsyncSession, user_id: str, entity_type: str, entity_id: str
    ) -> bool:
        fav = await favorite_repo.get_favorite(db, user_id, entity_type, entity_id)
        return fav is not None


favorite_service = FavoriteService()
