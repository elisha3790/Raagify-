from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.schemas.ai import AskResponse, SourceRef
from app.services.search import search_service
from app.services.gemini import gemini_service

import logging

logger = logging.getLogger(__name__)

class AIGuruService:
    async def ask(self, db: AsyncSession, question: str) -> AskResponse:
        # Extract keywords from question (naive extraction for Phase 10)
        # We strip common stop words roughly to ensure good search hits
        stopwords = {"what", "is", "a", "an", "the", "tell", "me", "about", "who", "when", "should", "i", "play", "explain", "of"}
        words = question.lower().replace("?", "").replace(".", "").split()
        keywords = [w for w in words if w not in stopwords]
        search_query = " ".join(keywords) if keywords else question
        
        logger.info("AI QUESTION: %s", question)
        logger.info("AI SEARCH QUERY: %s", search_query)

        # 1. Search Database for Context
        search_result = await search_service.execute_search(db, query=search_query, limit=3)
        
        total_results = search_result.meta.total_results
        logger.info("AI SEARCH RESULT COUNT: %s", total_results)
        
        # 2. Build Context String and Sources
        context_lines = []
        sources: List[SourceRef] = []
        
        for r in search_result.results.raags:
            sources.append(SourceRef(type="raag", name=r.name, id=r.id))
            context_lines.append(f"Raag: {r.name}\nThaat: {r.subtitle}\nDescription: {r.description}")
            
        for t in search_result.results.taals:
            sources.append(SourceRef(type="taal", name=t.name, id=t.id))
            bols = t.metadata.get('bols', 'N/A') if t.metadata else 'N/A'
            context_lines.append(f"Taal: {t.name}\nBeats: {t.subtitle}\nBols: {bols}\nDescription: {t.description}")
            
        for i in search_result.results.instruments:
            sources.append(SourceRef(type="instrument", name=i.name, id=i.id))
            context_lines.append(f"Instrument: {i.name}\nCategory: {i.subtitle}\nDescription: {i.description}")
            
        for a in search_result.results.artists:
            sources.append(SourceRef(type="artist", name=a.name, id=a.id))
            context_lines.append(f"Artist: {a.name}\nBio: {a.description}")

        context_str = "\n\n".join(context_lines)
        matched_records = ", ".join(f"{source.type.title()}: {source.name}" for source in sources)
        logger.info("MATCHED RECORDS: %s", matched_records or "None")
        logger.info("AI CONTEXT CHARACTERS: %s", len(context_str))

        # 3. Construct the Prompt
        prompt = f"""
You are AI Guru, an expert teacher of Indian Classical Music.
Use ONLY the supplied context.
If the answer is not present in the context, clearly say:
"I could not find that information in the Raagify knowledge base."
Do not invent facts.
Keep explanations beginner-friendly.
Use short paragraphs and bullet points when helpful.

=== CONTEXT START ===
{context_str}
=== CONTEXT END ===

User Question: {question}

Answer:
"""
        prompt_tokens_estimate = max(1, len(prompt) // 4)
        logger.info("PROMPT TOKENS: %s", prompt_tokens_estimate)

        # 4. Generate Response
        if not context_str.strip():
            answer = "I could not find that information in the Raagify knowledge base."
            # No context found means we still tried but Gemini isn't needed.
        elif not gemini_service.is_configured:
            logger.error("GEMINI CONFIGURATION ERROR: GEMINI_API_KEY not configured")
            answer = "Gemini API key not configured"
            sources = []
        else:
            answer = await gemini_service.generate_response(prompt)
            if not answer:
                answer = "I am unable to answer right now."
                sources = [] # Don't show sources if it failed
            else:
                logger.info("GEMINI RESPONSE RECEIVED")

        return AskResponse(
            answer=answer.strip(),
            sources=sources
        )

ai_guru_service = AIGuruService()
