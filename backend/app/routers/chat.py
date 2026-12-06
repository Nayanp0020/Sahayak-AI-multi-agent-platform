# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException

# language detection with graceful fallback (no hard dependency)
try:
    from langdetect import detect, DetectorFactory
    DetectorFactory.seed = 0
    _has_langdetect = True
except Exception:
    # langdetect not installed; fall back to a lightweight heuristic
    _has_langdetect = False
    import re

from ..models.schemas import AgentChatRequest, AgentChatResponse
from ..agents.student_agent import student_agent
from ..agents.farmer_agent import farmer_agent
from ..agents.knowledge_agent import knowledge_agent
from ..agents.career_agent import career_agent

router = APIRouter(prefix="/chat", tags=["Agent Chat Dispatcher"])

AGENT_REGISTRY = {
    "student": student_agent,
    "vidya": student_agent,
    "farmer": farmer_agent,
    "krishi": farmer_agent,
    "knowledge": knowledge_agent,
    "gyan": knowledge_agent,
    "career": career_agent,
}

def _detect_language_or_default(text: str, fallback: str = "en") -> str:
    """Detect language code for short text.

    Uses langdetect when available. Otherwise uses a heuristic:
    - If Devanagari characters are present, assume Hindi ('hi') unless Marathi-specific
      indicators are found (common Marathi words like 'आहे', 'तुम्ही', 'मला').
    - Otherwise, fall back to English ('en').
    """
    txt = (text or "").strip()
    if not txt:
        return fallback

    if _has_langdetect:
        try:
            lang = detect(txt)
            if lang in ("en", "hi", "mr"):
                return lang
        except Exception:
            pass

    # Heuristic fallback
    # Devanagari Unicode block: U+0900 - U+097F
    if any("\u0900" <= ch <= "\u097F" for ch in txt):
        # Marathi indicator words (common, simple heuristic)
        marathi_indicators = ["आहे", "तुम्ही", "मला", "माझा", "कसे", "काय"]
        lowered = txt
        for w in marathi_indicators:
            if w in lowered:
                return "mr"
        # Default to Hindi if Devanagari but no Marathi hints
        return "hi"

    # Basic Latin → English
    return "en"

@router.post("", response_model=AgentChatResponse)
def dispatch_chat_message(req: AgentChatRequest):
    """
    Directs user chat query to the requested specialized agent.

    If the client does not explicitly set `language` or sets it to 'auto', the server
    will attempt to detect the user's language from the message and instruct the
    agent to respond in that language (supports 'en', 'hi', 'mr').
    """
    agent = AGENT_REGISTRY.get(req.agent_id.lower())
    if not agent:
        # Default to student agent if not explicitly matched
        agent = student_agent

    history_dicts = [{"role": m.role, "content": m.content} for m in req.history] if req.history else []

    # Determine language: prefer explicit language unless it's 'auto' or empty
    requested_lang = (req.language or "").strip().lower()
    if requested_lang in ("", "auto"):
        lang_code = _detect_language_or_default(req.message, fallback="en")
    else:
        lang_code = requested_lang if requested_lang in ("en", "hi", "mr") else "en"
    
    result = agent.chat(
        message=req.message,
        history=history_dicts,
        language=lang_code,
        context=req.context
    )

    return AgentChatResponse(
        agent_id=result.get("agent_id", req.agent_id),
        reply=result.get("reply", ""),
        language=result.get("language", lang_code),
        suggested_actions=result.get("suggested_actions", []),
        metadata={"agent_name": agent.name}
    )
