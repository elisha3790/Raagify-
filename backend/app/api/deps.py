"""
app/api/deps.py

FastAPI dependency injection layer.

This module provides reusable dependencies for all routes.
The `get_current_user()` dependency currently returns a seeded default user
to allow full Favorites/Library functionality before authentication is built.

Future (Phase X - JWT Auth):
  Replace the body of `get_current_user()` to decode a JWT from the
  Authorization header and return the real user. No changes to any route,
  service, or repository files will be needed.
"""

from fastapi import Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db.database import AsyncSessionLocal
from app.models.user import User

DEFAULT_USER_ID = "default-user-id"


async def get_db() -> AsyncSession:
    """Yield an async database session."""
    async with AsyncSessionLocal() as session:
        yield session


async def get_current_user(
    db: AsyncSession = Depends(get_db),
) -> User:
    """
    Returns the currently authenticated user.

    Development behaviour: returns a seeded default user.
    Production (Phase X): decode the JWT from `Authorization: Bearer <token>`
    and look up the real user by ID.
    """
    result = await db.execute(select(User).filter(User.id == DEFAULT_USER_ID))
    user = result.scalars().first()

    if not user:
        # Auto-seed the default user if missing (e.g. fresh DB without migration)
        user = User(
            id=DEFAULT_USER_ID,
            email="default@raagify.app",
            name="Default User",
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)

    return user
