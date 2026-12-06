from typing import List, Optional, Dict, Any, Union
# pyrefly: ignore [missing-import]
from pydantic import BaseModel, Field

# Base Chat Message
class ChatMessage(BaseModel):
    role: str = Field(..., description="Role: 'user', 'assistant', or 'system'")
    content: str = Field(..., description="Message text content")

# Agent Chat Request
class AgentChatRequest(BaseModel):
    agent_id: str = Field(..., description="'student', 'farmer', 'knowledge', 'career', or 'general'")
    message: str = Field(..., description="User query message")
    history: Optional[List[ChatMessage]] = Field(default=[], description="Previous conversation turns")
    language: Optional[str] = Field(default="en", description="Language code: 'en', 'hi', 'mr'")
    context: Optional[Dict[str, Any]] = Field(default={}, description="Optional contextual payload")

# Agent Chat Response
class AgentChatResponse(BaseModel):
    agent_id: str
    reply: str
    language: str
    suggested_actions: Optional[List[str]] = []
    metadata: Optional[Dict[str, Any]] = {}

# Student Agent Schemas
class ScholarshipFilterRequest(BaseModel):
    education_level: Optional[str] = None
    category: Optional[str] = None
    gender: Optional[str] = None
    state: Optional[str] = None
    max_income: Optional[float] = None
    search_query: Optional[str] = None

class TimetableSubject(BaseModel):
    name: str
    difficulty: str = "Medium" # Easy, Medium, Hard
    priority: int = 1 # 1 to 5
    preferred_time: Optional[str] = "Any" # Morning, Afternoon, Evening, Night

class TimetableGenerateRequest(BaseModel):
    daily_study_hours: float = 4.0
    days_per_week: int = 6
    subjects: List[TimetableSubject]
    exam_date: Optional[str] = None
    break_interval_minutes: int = 45

class StudyTask(BaseModel):
    id: Optional[str] = None
    title: str
    subject: str
    due_date: Optional[str] = None
    priority: str = "Medium"
    completed: bool = False
    notes: Optional[str] = None

# Farmer Agent Schemas
class FarmerEligibilityRequest(BaseModel):
    land_acres: float
    farmer_type: str = "Small Farmer" # Marginal (<2.5 acres), Small (2.5-5 acres), Medium/Large (>5 acres), Tenant
    state: str
    annual_income: Optional[float] = None
    crop_types: List[str] = []
    has_water_source: bool = True
    is_tax_payer: bool = False
    is_govt_employee: bool = False
    has_kcc: bool = False

class SchemeMatchResult(BaseModel):
    scheme_id: str
    scheme_name: str
    eligible: bool
    match_percentage: int
    reasons: List[str]
    benefits_summary: str
    portal_url: str
    documents_required: List[str]

# Knowledge Agent Schemas
class DocumentSummarizeRequest(BaseModel):
    text_content: Optional[str] = None
    document_name: Optional[str] = None
    summary_type: str = "key_points" # "tldr", "key_points", "executive", "action_items"
    language: str = "en"

class DocumentQARequest(BaseModel):
    document_text: str
    question: str
    language: str = "en"

class CSVAnalysisRequest(BaseModel):
    csv_content: str
    filename: Optional[str] = "dataset.csv"

# Career Agent Schemas
class ResumeAnalyzeRequest(BaseModel):
    resume_text: str
    target_role: Optional[str] = "Software Engineer"
    experience_level: Optional[str] = "Entry Level" # Entry Level, Mid Level, Senior

class MockInterviewRequest(BaseModel):
    role: str
    topic: Optional[str] = "General"
    difficulty: str = "Medium"
    num_questions: int = 3

class InterviewEvaluateRequest(BaseModel):
    question: str
    user_answer: str
    target_role: str
