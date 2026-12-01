from typing import Optional, Any
from pydantic import BaseModel


VALID_ENTITY_TYPES = {"raag", "taal", "instrument", "artist"}


class FavoriteCreate(BaseModel):
    entity_type: str
    entity_id: str


class FavoriteResponse(BaseModel):
    id: str
    entity_type: str
    entity_id: str
    # Enriched entity details — populated by the service layer.
    name: Optional[str] = None
    subtitle: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    created_at: Optional[str] = None

    class Config:
        from_attributes = True


class FavoritesListResponse(BaseModel):
    raags: list[FavoriteResponse] = []
    taals: list[FavoriteResponse] = []
    instruments: list[FavoriteResponse] = []
    artists: list[FavoriteResponse] = []
    total: int = 0
