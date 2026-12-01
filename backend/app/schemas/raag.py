from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict
from datetime import datetime

class RaagBase(BaseModel):
    name: str
    hindi_name: Optional[str] = None
    thaat: str
    time_of_day: str
    mood: str
    vadi: str
    samvadi: str
    aroha: str
    avaroha: str
    pakad: str
    description: str

class RaagCreate(RaagBase):
    pass

class RaagResponse(RaagBase):
    id: str
    created_at: datetime
    updated_at: datetime
    metadata_json: Dict
    
    model_config = ConfigDict(from_attributes=True)
