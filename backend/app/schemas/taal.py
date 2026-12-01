from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict
from datetime import datetime

class TaalBase(BaseModel):
    name: str
    beat_count: int
    description: str

class TaalCreate(TaalBase):
    pass

class TaalResponse(TaalBase):
    id: str
    created_at: datetime
    updated_at: datetime
    metadata_json: Dict
    
    model_config = ConfigDict(from_attributes=True)
