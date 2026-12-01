from pydantic import BaseModel, Field
from typing import List

class AskRequest(BaseModel):
    question: str = Field(..., description="The user's question about Indian Classical Music")

class SourceRef(BaseModel):
    type: str = Field(..., description="Entity type: raag, taal, instrument, artist")
    name: str = Field(..., description="Name of the entity")
    id: str = Field(..., description="UUID of the entity")

class AskResponse(BaseModel):
    answer: str = Field(..., description="The generated educational response")
    sources: List[SourceRef] = Field(default_factory=list, description="References used to build the answer")
