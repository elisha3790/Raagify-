from sqlalchemy import String, Integer, Text
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.dialects.postgresql import JSONB

from app.models.base import TimestampedModel, generate_uuid
from app.db.database import Base

class Raag(Base, TimestampedModel):
    __tablename__ = "raags"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    hindi_name: Mapped[str] = mapped_column(String, nullable=True)
    thaat: Mapped[str] = mapped_column(String, index=True)
    time_of_day: Mapped[str] = mapped_column(String, index=True)
    mood: Mapped[str] = mapped_column(String)
    vadi: Mapped[str] = mapped_column(String)
    samvadi: Mapped[str] = mapped_column(String)
    aroha: Mapped[str] = mapped_column(String)
    avaroha: Mapped[str] = mapped_column(String)
    pakad: Mapped[str] = mapped_column(String)
    description: Mapped[str] = mapped_column(Text)
    image_url: Mapped[str] = mapped_column(String, nullable=True)
    
    metadata_json: Mapped[dict] = mapped_column(JSONB, default=dict)

class Taal(Base, TimestampedModel):
    __tablename__ = "taals"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    beat_count: Mapped[int] = mapped_column(Integer)
    bols: Mapped[str] = mapped_column(Text, nullable=True)
    description: Mapped[str] = mapped_column(Text)
    metadata_json: Mapped[dict] = mapped_column(JSONB, default=dict)

class Instrument(Base, TimestampedModel):
    __tablename__ = "instruments"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    category: Mapped[str] = mapped_column(String, index=True)
    description: Mapped[str] = mapped_column(Text)
    image_url: Mapped[str] = mapped_column(String, nullable=True)
    metadata_json: Mapped[dict] = mapped_column(JSONB, default=dict)

class Artist(Base, TimestampedModel):
    __tablename__ = "artists"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String, index=True, nullable=False)
    instrument_id: Mapped[str] = mapped_column(String, nullable=True)
    bio: Mapped[str] = mapped_column(Text)
    image_url: Mapped[str] = mapped_column(String, nullable=True)
    metadata_json: Mapped[dict] = mapped_column(JSONB, default=dict)
