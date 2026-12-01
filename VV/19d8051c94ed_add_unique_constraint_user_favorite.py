"""add_unique_constraint_user_favorite

Revision ID: 19d8051c94ed
Revises: 6083f8d74507
Create Date: 2026-06-20 01:26:23.872163

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '19d8051c94ed'
down_revision: Union[str, Sequence[str], None] = '6083f8d74507'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # Ensure the users and favorites tables exist (created by create_all in dev).
    # Add the unique constraint to prevent duplicate favorites.
    op.create_unique_constraint(
        "uq_user_favorite",
        "favorites",
        ["user_id", "entity_type", "entity_id"]
    )
    # Seed a default user for development (no auth yet).
    op.execute("""
        INSERT INTO users (id, email, name, created_at, updated_at)
        VALUES (
            'default-user-id',
            'default@raagify.app',
            'Default User',
            NOW(),
            NOW()
        )
        ON CONFLICT (email) DO NOTHING;
    """)


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_constraint("uq_user_favorite", "favorites", type_="unique")
