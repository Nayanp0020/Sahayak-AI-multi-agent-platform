# pyrefly: ignore [missing-import]
from fastapi import APIRouter, Query
# pyrefly: ignore [missing-import]
from typing import List, Dict, Any, Optional
from ..models.schemas import FarmerEligibilityRequest
from ..agents.farmer_agent import farmer_agent

router = APIRouter(prefix="/farmer", tags=["Farmer Agent (Krishi Sahayak)"])

@router.get("/schemes")
def get_all_schemes(category: Optional[str] = Query(None, description="Filter by category")):
    """Returns agricultural schemes with optional category filtering."""
    schemes = farmer_agent.get_schemes_by_category(category)
    return {"status": "success", "count": len(schemes), "data": schemes}

@router.post("/eligibility/check")
def check_eligibility(req: FarmerEligibilityRequest):
    """Calculates eligibility scores and personalized advice across all schemes."""
    results = farmer_agent.check_eligibility(req)
    eligible_count = sum(1 for r in results if r["eligible"])
    return {
        "status": "success",
        "total_evaluated": len(results),
        "eligible_schemes_count": eligible_count,
        "results": results
    }
