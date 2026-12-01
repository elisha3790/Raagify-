from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from sqlalchemy.exc import IntegrityError

from app.models.user import Favorite
from app.models.base import generate_uuid


class FavoriteRepository:
    async def get_user_favorites(
        self, db: AsyncSession, user_id: str
    ) -> List[Favorite]:
        result = await db.execute(
            select(Favorite)
            .filter(Favorite.user_id == user_id)
            .order_by(Favorite.created_at.desc())
        )
        return list(result.scalars().all())

    async def get_favorite(
        self,
        db: AsyncSession,
        user_id: str,
        entity_type: str,
        entity_id: str,
    ) -> Optional[Favorite]:
        result = await db.execute(
            select(Favorite).filter(
                Favorite.user_id == user_id,
                Favorite.entity_type == entity_type,
                Favorite.entity_id == entity_id,
            )
        )
        return result.scalars().first()

    async def add_favorite(
        self,
        db: AsyncSession,
        user_id: str,
        entity_type: str,
        entity_id: str,
    ) -> Optional[Favorite]:
        """
        Adds a favorite. Returns the created Favorite, or None if already exists.
        Uses INSERT ... ON CONFLICT DO NOTHING pattern via try/except on
        the unique constraint, keeping the service layer clean.
        """
        favorite = Favorite(
            id=generate_uuid(),
            user_id=user_id,
            entity_type=entity_type,
            entity_id=entity_id,
        )
        db.add(favorite)
        try:
            await db.commit()
            await db.refresh(favorite)
            return favorite
        except IntegrityError:
            # Duplicate — already favorited; rollback and return existing
            await db.rollback()
            return await self.get_favorite(db, user_id, entity_type, entity_id)

    async def remove_favorite(
        self,
        db: AsyncSession,
        user_id: str,
        entity_type: str,
        entity_id: str,
    ) -> bool:
        result = await db.execute(
            delete(Favorite).filter(
                Favorite.user_id == user_id,
                Favorite.entity_type == entity_type,
                Favorite.entity_id == entity_id,
            )
        )
        await db.commit()
        return result.rowcount > 0


favorite_repo = FavoriteRepository()
