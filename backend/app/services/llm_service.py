import logging
from typing import List, Dict, Optional

# pyrefly: ignore [missing-import]
from groq import Groq

from ..config import settings


# ============================================================
# LOGGER
# ============================================================

logger = logging.getLogger(__name__)


# ============================================================
# LLM SERVICE
# ============================================================

class LLMService:
    """
    Centralized LLM service for Sahayak AI.

    Handles:
    - Groq client initialization
    - System prompts
    - User messages
    - Groq chat completion
    - Error handling
    """

    def __init__(self):
        self.api_key = settings.GROQ_API_KEY
        self.client: Optional[Groq] = None

        # ----------------------------------------------------
        # Validate API key
        # ----------------------------------------------------

        if not self.api_key:
            logger.error(
                "GROQ_API_KEY is missing. "
                "Please add GROQ_API_KEY to your .env file."
            )
            return

        # ----------------------------------------------------
        # Initialize Groq
        # ----------------------------------------------------

        try:
            self.client = Groq(api_key=self.api_key)

            logger.info(
                "================================================"
            )
            logger.info(
                "Groq client initialized successfully."
            )
            logger.info(
                f"Default model: {settings.DEFAULT_LLM_MODEL}"
            )
            logger.info(
                "================================================"
            )

        except Exception as e:
            logger.exception(
                f"Failed to initialize Groq client: {e}"
            )

            self.client = None

    # ========================================================
    # CHAT COMPLETION
    # ========================================================

    def chat_completion(
        self,
        messages: List[Dict[str, str]],
        system_prompt: Optional[str] = None,
        model: Optional[str] = None,
        temperature: float = 0.6,
        max_tokens: int = 1024
    ) -> str:

        """
        Send a conversation to Groq and return the AI response.

        Parameters
        ----------
        messages:
            List of messages such as:
            [
                {
                    "role": "user",
                    "content": "What is AI?"
                }
            ]

        system_prompt:
            Instructions defining the behavior of the
            specialized Sahayak AI agent.

        model:
            Optional Groq model override.

        temperature:
            Controls response creativity.

        max_tokens:
            Maximum response length.
        """

        # ----------------------------------------------------
        # Validate messages
        # ----------------------------------------------------

        if not messages:

            logger.warning(
                "chat_completion() received an empty messages list."
            )

            return (
                "I didn't receive your question. "
                "Please enter a question and try again."
            )

        # ----------------------------------------------------
        # Check Groq client
        # ----------------------------------------------------

        if not self.client:

            logger.error(
                "Groq client is not available."
            )

            return (
                "I'm unable to connect to the AI service right now. "
                "Please check the GROQ_API_KEY configuration "
                "and restart the backend."
            )

        # ----------------------------------------------------
        # Select model
        # ----------------------------------------------------

        model_name = (
            model
            or settings.DEFAULT_LLM_MODEL
        )

        # ----------------------------------------------------
        # Build messages
        # ----------------------------------------------------

        full_messages: List[Dict[str, str]] = []

        if system_prompt:

            full_messages.append(
                {
                    "role": "system",
                    "content": system_prompt
                }
            )

        full_messages.extend(messages)

        # ----------------------------------------------------
        # Debug logging
        # ----------------------------------------------------

        logger.info(
            "------------------------------------------------"
        )

        logger.info(
            f"Sending request to Groq"
        )

        logger.info(
            f"Model: {model_name}"
        )

        logger.info(
            f"Messages: {len(full_messages)}"
        )

        logger.info(
            f"User message: {messages[-1].get('content', '')}"
        )

        logger.info(
            "------------------------------------------------"
        )

        # ----------------------------------------------------
        # Call Groq
        # ----------------------------------------------------

        try:

            response = self.client.chat.completions.create(

                model=model_name,

                messages=full_messages,

                temperature=temperature,

                max_tokens=max_tokens,
            )

        except Exception as e:

            logger.exception(
                f"Groq API request failed: {e}"
            )

            return (
                "Sorry, I couldn't connect to the AI service. "
                "Please try again in a moment."
            )

        # ----------------------------------------------------
        # Validate response
        # ----------------------------------------------------

        try:

            if not response:

                logger.error(
                    "Groq returned an empty response object."
                )

                return (
                    "I couldn't generate a response. "
                    "Please try again."
                )

            if not response.choices:

                logger.error(
                    "Groq returned no choices."
                )

                return (
                    "I couldn't generate a response. "
                    "Please try again."
                )

            answer = response.choices[0].message.content

            if not answer:

                logger.error(
                    "Groq returned an empty message."
                )

                return (
                    "I received an empty response from the AI. "
                    "Please try asking your question again."
                )

            answer = answer.strip()

            logger.info(
                "Groq response generated successfully."
            )

            logger.info(
                f"Response length: {len(answer)} characters"
            )

            return answer

        except Exception as e:

            logger.exception(
                f"Error processing Groq response: {e}"
            )

            return (
                "I received a response from the AI, "
                "but something went wrong while processing it."
            )


# ============================================================
# GLOBAL LLM SERVICE INSTANCE
# ============================================================

llm_service = LLMService()