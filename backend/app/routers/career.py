# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException

# pyrefly: ignore [missing-import]
from typing import Optional

# pyrefly: ignore [missing-import]
from ..models.schemas import ResumeAnalyzeRequest, MockInterviewRequest, InterviewEvaluateRequest

# pyrefly: ignore [missing-import]
from ..agents.career_agent import career_agent

router = APIRouter(prefix="/career", tags=["Career Agent (Career Sahayak)"])

@router.get("/roadmaps")
def get_career_roadmaps():
    """Returns curated learning paths for top tech, data, and agriculture careers."""
    roadmaps = career_agent.get_roadmaps()
    return {"status": "success", "count": len(roadmaps), "data": roadmaps}

@router.post("/resume/analyze")
def analyze_resume(req: ResumeAnalyzeRequest):
    """Analyzes resume text for ATS score, missing keywords, and detailed advice."""
    if not req.resume_text or len(req.resume_text.strip()) < 30:
        raise HTTPException(status_code=400, detail="Please provide meaningful resume text (at least 30 characters).")
    result = career_agent.analyze_resume(req)
    return {"status": "success", "data": result}

@router.post("/interview/generate")
def generate_interview_questions(req: MockInterviewRequest):
    """Generates mock interview questions tailored to a specific job role."""
    result = career_agent.generate_interview_questions(req)
    return {"status": "success", "data": result}

@router.post("/interview/evaluate")
def evaluate_interview_answer(req: InterviewEvaluateRequest):
    """Evaluates candidate's answer and provides numerical score and constructive feedback."""
    result = career_agent.evaluate_interview_answer(req)
    return {"status": "success", "data": result}
