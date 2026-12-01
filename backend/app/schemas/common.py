from pydantic import BaseModel
from typing import TypeVar, Generic, List

T = TypeVar('T')

class PaginationMeta(BaseModel):
    total: int
    has_more: bool

class PaginatedResponse(BaseModel, Generic[T]):
    data: List[T]
    meta: PaginationMeta
