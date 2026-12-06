from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any, Optional
from ..models.schemas import ScholarshipFilterRequest, TimetableGenerateRequest
from ..agents.student_agent import student_agent

router = APIRouter(prefix="/student", tags=["Student Agent (Vidya Sahayak)"])

@router.get("/scholarships")
def get_all_scholarships():
    """Returns all available scholarships in the database."""
    return {"status": "success", "count": len(student_agent.scholarships), "data": student_agent.scholarships}

@router.post("/scholarships/filter")
def filter_scholarships(req: ScholarshipFilterRequest):
    """Filters scholarships based on education level, income, gender, and state."""
    results = student_agent.filter_scholarships(req)
    return {"status": "success", "count": len(results), "data": results}

@router.post("/timetable/generate")
def generate_timetable(req: TimetableGenerateRequest):
    """Generates an optimized weekly timetable schedule."""
    if not req.subjects:
        raise HTTPException(status_code=400, detail="Please provide at least one subject.")
    timetable = student_agent.generate_timetable(req)
    return {"status": "success", "data": timetable}
