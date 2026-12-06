from abc import ABC, abstractmethod
from typing import Dict, Any, List, Optional
from ..services.llm_service import llm_service

class BaseAgent(ABC):
    def __init__(self, agent_id: str, name: str, description: str):
        self.agent_id = agent_id
        self.name = name
        self.description = description

    @abstractmethod
    def get_system_prompt(self, language: str = "en") -> str:
        """Returns the domain-specific system prompt configured for the given language."""
        pass

    def chat(self, message: str, history: Optional[List[Dict[str, str]]] = None, language: str = "en", context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Base conversational method with history and context."""
        # Prefix system prompt with an explicit ASCII agent marker so fallback heuristics
        # can reliably detect the active agent even for non-English prompts.
        system_prompt = f"[agent_id:{self.agent_id}]\n" + self.get_system_prompt(language)
        
        messages = []
        if history:
            messages.extend(history)
        
        # Add current user message with context if provided
        user_content = message
        if context:
            user_content += f"\n\n[Active App Context: {context}]"
        
        messages.append({"role": "user", "content": user_content})

        reply = llm_service.chat_completion(
            messages=messages,
            system_prompt=system_prompt,
            temperature=0.6
        )

        return {
            "agent_id": self.agent_id,
            "reply": reply,
            "language": language,
            "suggested_actions": self.get_suggested_actions(message, language)
        }

    def get_suggested_actions(self, last_query: str, language: str = "en") -> List[str]:
        return []
