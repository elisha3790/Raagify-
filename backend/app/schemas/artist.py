from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict
from datetime import datetime

class ArtistBase(BaseModel):
    name: str
    instrument_id: Optional[str] = None
    bio: str

class ArtistCreate(ArtistBase):
    pass

class ArtistResponse(ArtistBase):
    id: str
    created_at: datetime
    updated_at: datetime
    metadata_json: Dict
    
    model_config = ConfigDict(from_attributes=True)
