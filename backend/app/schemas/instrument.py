from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict
from datetime import datetime

class InstrumentBase(BaseModel):
    name: str
    category: str
    description: str

class InstrumentCreate(InstrumentBase):
    pass

class InstrumentResponse(InstrumentBase):
    id: str
    created_at: datetime
    updated_at: datetime
    metadata_json: Dict
    
    model_config = ConfigDict(from_attributes=True)
