import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.content import raag_repo, taal_repo, instrument_repo, artist_repo
from app.schemas.search import SearchResponse, SearchResponseGroup, SearchResultItem, SearchMeta

class SearchService:
    async def execute_search(self, db: AsyncSession, query: str, limit: int = 10) -> SearchResponse:
        if not query or len(query.strip()) < 2:
            return SearchResponse(
                query=query,
                results=SearchResponseGroup(),
                meta=SearchMeta(total_results=0)
            )

        clean_query = query.strip()
        
        # Execute searches sequentially because AsyncSession does not support concurrent queries
        raags = await raag_repo.search(db, clean_query, limit)
        taals = await taal_repo.search(db, clean_query, limit)
        instruments = await instrument_repo.search(db, clean_query, limit)
        artists = await artist_repo.search(db, clean_query, limit)

        # Map to SearchResultItem
        mapped_raags = [
            SearchResultItem(
                id=r.id, type="raag", name=r.name, subtitle=f"{r.thaat} Thaat", description=r.description, image=r.image_url
            ) for r in raags
        ]
        
        mapped_taals = [
            SearchResultItem(
                id=t.id, type="taal", name=t.name, subtitle=f"{t.beat_count} Beats", description=t.description, image=None, metadata={"bols": t.bols}
            ) for t in taals
        ]
        
        mapped_instruments = [
            SearchResultItem(
                id=i.id, type="instrument", name=i.name, subtitle=i.category, description=i.description, image=i.image_url
            ) for i in instruments
        ]
        
        mapped_artists = [
            SearchResultItem(
                id=a.id, type="artist", name=a.name, subtitle="Artist", description=a.bio, image=a.image_url
            ) for a in artists
        ]

        total = len(mapped_raags) + len(mapped_taals) + len(mapped_instruments) + len(mapped_artists)

        return SearchResponse(
            query=clean_query,
            results=SearchResponseGroup(
                raags=mapped_raags,
                taals=mapped_taals,
                instruments=mapped_instruments,
                artists=mapped_artists
            ),
            meta=SearchMeta(total_results=total)
        )

search_service = SearchService()
