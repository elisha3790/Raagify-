"""add_pg_trgm_and_search_indexes

Revision ID: 6083f8d74507
Revises: 
Create Date: 2026-06-20 01:15:16.031960

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6083f8d74507'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.execute('CREATE EXTENSION IF NOT EXISTS pg_trgm;')
    
    op.execute('CREATE INDEX IF NOT EXISTS ix_raags_name_trgm ON raags USING gin (name gin_trgm_ops);')
    op.execute('CREATE INDEX IF NOT EXISTS ix_raags_hindi_name_trgm ON raags USING gin (hindi_name gin_trgm_ops);')
    op.execute('CREATE INDEX IF NOT EXISTS ix_raags_description_trgm ON raags USING gin (description gin_trgm_ops);')
    
    op.execute('CREATE INDEX IF NOT EXISTS ix_taals_name_trgm ON taals USING gin (name gin_trgm_ops);')
    op.execute('CREATE INDEX IF NOT EXISTS ix_taals_description_trgm ON taals USING gin (description gin_trgm_ops);')
    
    op.execute('CREATE INDEX IF NOT EXISTS ix_instruments_name_trgm ON instruments USING gin (name gin_trgm_ops);')
    op.execute('CREATE INDEX IF NOT EXISTS ix_instruments_description_trgm ON instruments USING gin (description gin_trgm_ops);')
    
    op.execute('CREATE INDEX IF NOT EXISTS ix_artists_name_trgm ON artists USING gin (name gin_trgm_ops);')
    op.execute('CREATE INDEX IF NOT EXISTS ix_artists_bio_trgm ON artists USING gin (bio gin_trgm_ops);')


def downgrade() -> None:
    """Downgrade schema."""
    op.execute('DROP INDEX IF EXISTS ix_artists_bio_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_artists_name_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_instruments_description_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_instruments_name_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_taals_description_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_taals_name_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_raags_description_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_raags_hindi_name_trgm;')
    op.execute('DROP INDEX IF EXISTS ix_raags_name_trgm;')
    
    op.execute('DROP EXTENSION IF EXISTS pg_trgm;')
