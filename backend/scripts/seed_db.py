import sys
from pathlib import Path
import asyncio
import json
import os
import time

sys.path.append(str(Path(__file__).resolve().parents[1]))

from sqlalchemy.ext.asyncio import AsyncSession
from app.db.database import AsyncSessionLocal
from app.repositories.content import raag_repo, taal_repo, instrument_repo, artist_repo

DATA_DIR = Path(__file__).resolve().parents[1] / "data"

async def load_json(filename: str):
    file_path = DATA_DIR / filename
    if not file_path.exists():
        return []
    with open(file_path, "r", encoding="utf-8") as f:
        return json.load(f)

async def seed_data():
    start_time = time.time()
    
    print("Starting production seed process...")
    
    raags_data = await load_json("raags.json")
    taals_data = await load_json("taals.json")
    instruments_data = await load_json("instruments.json")
    artists_data = await load_json("artists.json")

    stats = {
        "raags": {"loaded": 0, "skipped": 0, "errors": 0},
        "taals": {"loaded": 0, "skipped": 0, "errors": 0},
        "instruments": {"loaded": 0, "skipped": 0, "errors": 0},
        "artists": {"loaded": 0, "skipped": 0, "errors": 0},
    }

    async with AsyncSessionLocal() as db:
        
        # --- RAAGS ---
        print("\nLoading Raags...")
        for item in raags_data:
            try:
                existing = await raag_repo.get_by_name(db, item["name"])
                if existing:
                    await raag_repo.update(db, existing, item)
                    stats["raags"]["loaded"] += 1
                else:
                    await raag_repo.create(db, item)
                    stats["raags"]["loaded"] += 1
            except Exception as e:
                print(f"Error loading Raag '{item.get('name')}': {e}")
                stats["raags"]["errors"] += 1
        await db.commit()
        print(f"Loaded {stats['raags']['loaded']} new Raags")

        # --- TAALS ---
        print("\nLoading Taals...")
        for item in taals_data:
            try:
                existing = await taal_repo.get_by_name(db, item["name"])
                if existing:
                    await taal_repo.update(db, existing, item)
                    stats["taals"]["loaded"] += 1
                else:
                    await taal_repo.create(db, item)
                    stats["taals"]["loaded"] += 1
            except Exception as e:
                print(f"Error loading Taal '{item.get('name')}': {e}")
                stats["taals"]["errors"] += 1
        await db.commit()
        print(f"Loaded {stats['taals']['loaded']} new Taals")

        # --- INSTRUMENTS ---
        print("\nLoading Instruments...")
        for item in instruments_data:
            try:
                existing = await instrument_repo.get_by_name(db, item["name"])
                if existing:
                    await instrument_repo.update(db, existing, item)
                    stats["instruments"]["loaded"] += 1
                else:
                    await instrument_repo.create(db, item)
                    stats["instruments"]["loaded"] += 1
            except Exception as e:
                print(f"Error loading Instrument '{item.get('name')}': {e}")
                stats["instruments"]["errors"] += 1
        await db.commit()
        print(f"Loaded {stats['instruments']['loaded']} new Instruments")

        # --- ARTISTS ---
        print("\nLoading Artists...")
        for item in artists_data:
            try:
                existing = await artist_repo.get_by_name(db, item["name"])
                if existing:
                    await artist_repo.update(db, existing, item)
                    stats["artists"]["loaded"] += 1
                else:
                    await artist_repo.create(db, item)
                    stats["artists"]["loaded"] += 1
            except Exception as e:
                print(f"Error loading Artist '{item.get('name')}': {e}")
                stats["artists"]["errors"] += 1
        await db.commit()
        print(f"Loaded {stats['artists']['loaded']} new Artists")

    total_skipped = sum(s["skipped"] for s in stats.values())
    duration = time.time() - start_time

    print("\nSeed Complete\n")
    print(f"Raags: {stats['raags']['loaded']}")
    print(f"Taals: {stats['taals']['loaded']}")
    print(f"Instruments: {stats['instruments']['loaded']}")
    print(f"Artists: {stats['artists']['loaded']}\n")
    print(f"Skipped Duplicates: {total_skipped}")
    if sum(s["errors"] for s in stats.values()) > 0:
        print(f"Errors encountered: {sum(s['errors'] for s in stats.values())}")
    print(f"\nDuration: {duration:.2f} seconds")


if __name__ == "__main__":
    asyncio.run(seed_data())
