from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_, cast, String
from typing import List, Optional
from app.models.content import Raag, Taal, Instrument, Artist
from app.repositories.base import BaseRepository

def _patterns(query: str) -> list[str]:
    terms = [term.strip() for term in query.split() if len(term.strip()) >= 2]
    values = [query.strip(), *terms]
    return [f"%{value}%" for value in dict.fromkeys(values) if value]

class RaagRepository(BaseRepository[Raag]):
    def __init__(self):
        super().__init__(Raag)

    async def get_by_name(self, db: AsyncSession, name: str) -> Optional[Raag]:
        result = await db.execute(select(self.model).filter(self.model.name == name))
        return result.scalars().first()
        
    async def search(self, db: AsyncSession, query: str, limit: int = 10) -> List[Raag]:
        stmt = select(self.model).filter(
            or_(
                *[
                    field.ilike(pattern)
                    for pattern in _patterns(query)
                    for field in (
                        self.model.name,
                        self.model.hindi_name,
                        self.model.thaat,
                        self.model.mood,
                        self.model.description,
                    )
                ]
            )
        ).limit(limit)
        result = await db.execute(stmt)
        return list(result.scalars().all())

class TaalRepository(BaseRepository[Taal]):
    def __init__(self):
        super().__init__(Taal)

    async def get_by_name(self, db: AsyncSession, name: str) -> Optional[Taal]:
        result = await db.execute(select(self.model).filter(self.model.name == name))
        return result.scalars().first()

    async def search(self, db: AsyncSession, query: str, limit: int = 10) -> List[Taal]:
        stmt = select(self.model).filter(
            or_(
                *[
                    field.ilike(pattern)
                    for pattern in _patterns(query)
                    for field in (
                        self.model.name,
                        cast(self.model.beat_count, String),
                        self.model.description,
                    )
                ]
            )
        ).limit(limit)
        result = await db.execute(stmt)
        return list(result.scalars().all())

class InstrumentRepository(BaseRepository[Instrument]):
    def __init__(self):
        super().__init__(Instrument)

    async def get_by_name(self, db: AsyncSession, name: str) -> Optional[Instrument]:
        result = await db.execute(select(self.model).filter(self.model.name == name))
        return result.scalars().first()

    async def search(self, db: AsyncSession, query: str, limit: int = 10) -> List[Instrument]:
        stmt = select(self.model).filter(
            or_(
                *[
                    field.ilike(pattern)
                    for pattern in _patterns(query)
                    for field in (
                        self.model.name,
                        self.model.category,
                        self.model.description,
                    )
                ]
            )
        ).limit(limit)
        result = await db.execute(stmt)
        return list(result.scalars().all())

class ArtistRepository(BaseRepository[Artist]):
    def __init__(self):
        super().__init__(Artist)

    async def get_by_name(self, db: AsyncSession, name: str) -> Optional[Artist]:
        result = await db.execute(select(self.model).filter(self.model.name == name))
        return result.scalars().first()

    async def search(self, db: AsyncSession, query: str, limit: int = 10) -> List[Artist]:
        stmt = select(self.model).filter(
            or_(
                *[
                    field.ilike(pattern)
                    for pattern in _patterns(query)
                    for field in (
                        self.model.name,
                        self.model.bio,
                    )
                ]
            )
        ).limit(limit)
        result = await db.execute(stmt)
        return list(result.scalars().all())

raag_repo = RaagRepository()
taal_repo = TaalRepository()
instrument_repo = InstrumentRepository()
artist_repo = ArtistRepository()
