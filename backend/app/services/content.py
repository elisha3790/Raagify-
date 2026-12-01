from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Tuple, TypeVar, Generic
from app.repositories.content import raag_repo, taal_repo, instrument_repo, artist_repo
from app.models.content import Raag, Taal, Instrument, Artist

class ContentService:
    @staticmethod
    async def get_raags(db: AsyncSession, skip: int = 0, limit: int = 20) -> Tuple[List[Raag], int]:
        items = await raag_repo.get_multi(db, skip=skip, limit=limit)
        total = await raag_repo.count(db)
        return items, total

    @staticmethod
    async def get_raag_by_id(db: AsyncSession, id: str) -> Raag | None:
        return await raag_repo.get(db, id)

    @staticmethod
    async def get_taals(db: AsyncSession, skip: int = 0, limit: int = 20) -> Tuple[List[Taal], int]:
        items = await taal_repo.get_multi(db, skip=skip, limit=limit)
        total = await taal_repo.count(db)
        return items, total

    @staticmethod
    async def get_taal_by_id(db: AsyncSession, id: str) -> Taal | None:
        return await taal_repo.get(db, id)

    @staticmethod
    async def get_instruments(db: AsyncSession, skip: int = 0, limit: int = 20) -> Tuple[List[Instrument], int]:
        items = await instrument_repo.get_multi(db, skip=skip, limit=limit)
        total = await instrument_repo.count(db)
        return items, total

    @staticmethod
    async def get_instrument_by_id(db: AsyncSession, id: str) -> Instrument | None:
        return await instrument_repo.get(db, id)

    @staticmethod
    async def get_artists(db: AsyncSession, skip: int = 0, limit: int = 20) -> Tuple[List[Artist], int]:
        items = await artist_repo.get_multi(db, skip=skip, limit=limit)
        total = await artist_repo.count(db)
        return items, total

    @staticmethod
    async def get_artist_by_id(db: AsyncSession, id: str) -> Artist | None:
        return await artist_repo.get(db, id)

content_service = ContentService()
