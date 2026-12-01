from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, get_current_user
from app.models.user import User
from app.schemas.ai import AskRequest, AskResponse
from app.services.ai_guru import ai_guru_service

router = APIRouter()

@router.post("/ask", response_model=AskResponse, summary="Ask AI Guru a question")
async def ask_guru(
    payload: AskRequest,
    db: AsyncSession = Depends(get_db),
    # Require authentication (using our default user for now)
    current_user: User = Depends(get_current_user),
):
    """
    Submit a question to the AI Guru.
    The service will search the PostgreSQL database for relevant context,
    build a RAG prompt, and return a Gemini-generated answer along with sources.
    """
    return await ai_guru_service.ask(db, payload.question)
