# pyrefly: ignore [missing-import]
import os

# pyrefly: ignore [missing-import]
from pathlib import Path

# pyrefly: ignore [missing-import]
from pydantic import BaseModel

# pyrefly: ignore [missing-import]
from dotenv import load_dotenv

# Load .env if present
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATASETS_DIR = BASE_DIR / "datasets"

class Settings(BaseModel):
    PROJECT_NAME: str = "Sahayak AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    # llama-3.1-8b-instant / llama3-70b-8192 / llama-3.3-70b-versatile were all
    # decommissioned by Groq in 2026. Using their currently recommended replacements.
    DEFAULT_LLM_MODEL: str = os.getenv("DEFAULT_LLM_MODEL", "openai/gpt-oss-20b")
    FALLBACK_LLM_MODEL: str = os.getenv("FALLBACK_LLM_MODEL", "openai/gpt-oss-120b")
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"
    
    DATASETS_PATH: Path = DATASETS_DIR
    SCHOLARSHIPS_FILE: Path = DATASETS_DIR / "scholarships.json"
    FARMER_SCHEMES_FILE: Path = DATASETS_DIR / "farmer_schemes.json"
    CAREER_ROADMAPS_FILE: Path = DATASETS_DIR / "career_roadmaps.json"
    SAMPLE_DOCS_DIR: Path = DATASETS_DIR / "sample_docs"

settings = Settings()