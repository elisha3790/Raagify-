from typing import List, Optional, Any
from pydantic import BaseModel

class SearchResultItem(BaseModel):
    id: str
    type: str # 'raag', 'taal', 'instrument', 'artist'
    name: str
    subtitle: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    metadata: Optional[dict[str, Any]] = None

class SearchResponseGroup(BaseModel):
    raags: List[SearchResultItem] = []
    taals: List[SearchResultItem] = []
    instruments: List[SearchResultItem] = []
    artists: List[SearchResultItem] = []

class SearchMeta(BaseModel):
    total_results: int

class SearchResponse(BaseModel):
    query: str
    results: SearchResponseGroup
    meta: SearchMeta
