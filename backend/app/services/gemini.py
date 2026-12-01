import os
import logging
from typing import Optional
from google import genai
from google.genai import types
from google.genai.errors import APIError
from app.core.config import settings

logger = logging.getLogger(__name__)

# Constants
MODEL_NAME = "gemini-2.5-flash"
TIMEOUT_MS = 15000  # 15 seconds

class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY or os.environ.get("GEMINI_API_KEY")
        if not self.api_key:
            logger.warning("GEMINI_API_KEY is not set. AI Guru will return fallback responses.")
            self.client = None
        else:
            logger.info("GEMINI_API_KEY detected. Initializing Gemini Client.")
            self.client = genai.Client(api_key=self.api_key)

    @property
    def is_configured(self) -> bool:
        return self.client is not None

    async def generate_response(self, prompt: str) -> Optional[str]:
        """
        Sends the prompt to Gemini and returns the response.
        Returns None if API key is missing or an error/timeout occurs.
        """
        if not self.client:
            logger.error("Gemini client not initialized. Aborting request.")
            return None

        try:
            config = types.GenerateContentConfig(
                temperature=0.3,
                max_output_tokens=1024,
            )
            
            logger.info("Starting Gemini request...")
            # Use async client
            response = await self.client.aio.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
                config=config,
            )
            logger.info("Gemini response received successfully.")
            return response.text

        except APIError as e:
            logger.error(f"Gemini API Error: {e}", exc_info=True)
            return None
        except Exception as e:
            logger.error(f"Unexpected error calling Gemini: {e}", exc_info=True)
            return None

gemini_service = GeminiService()
