import base64
from pathlib import Path
# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from typing import Optional
from ..models.schemas import DocumentSummarizeRequest, DocumentQARequest, CSVAnalysisRequest
from ..agents.knowledge_agent import knowledge_agent
from ..services.doc_parser import doc_parser
from ..config import settings

router = APIRouter(prefix="/knowledge", tags=["Knowledge Agent (Gyan Sahayak)"])

@router.post("/summarize")
def summarize_document(req: DocumentSummarizeRequest):
    """Summarizes text or document content with bullet points and action items."""
    result = knowledge_agent.summarize_document(req)
    return {"status": "success", "data": result}

@router.post("/analyze-csv")
def analyze_csv(req: CSVAnalysisRequest):
    """Parses and computes statistical summary and AI insights from CSV content."""
    result = knowledge_agent.analyze_csv(req)
    return {"status": "success", "data": result}

@router.post("/ask")
def ask_document_question(req: DocumentQARequest):
    """Answers specific questions strictly against the provided document text via RAG."""
    result = knowledge_agent.ask_document(req)
    return {"status": "success", "data": result}

@router.get("/samples")
def get_sample_documents():
    """Returns list and contents of sample documents for quick testing."""
    samples = []
    sample_dir = settings.SAMPLE_DOCS_DIR
    if sample_dir.exists():
        for f in sample_dir.glob("*"):
            if f.is_file():
                try:
                    content = f.read_text(encoding="utf-8")
                    samples.append({
                        "filename": f.name,
                        "file_type": f.suffix.replace(".", ""),
                        "size_bytes": f.stat().st_size,
                        "content": content
                    })
                except Exception:
                    pass
    return {"status": "success", "data": samples}
