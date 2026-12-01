import asyncio
from app.db.database import AsyncSessionLocal
from app.services.ai_guru import ai_guru_service
from app.core.config import settings

async def main():
    async with AsyncSessionLocal() as db:
        question = "What are the bols of Dadra?"
        print(f"Q: {question}")
        response = await ai_guru_service.ask(db, question)
        print(f"A: {response.answer}")

if __name__ == "__main__":
    if settings.GEMINI_API_KEY:
        asyncio.run(main())
    else:
        print("No GEMINI_API_KEY found, skipping test.")
