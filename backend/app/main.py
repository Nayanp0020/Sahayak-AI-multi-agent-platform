# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routers import student, farmer, knowledge, career, chat

app = FastAPI(
    title="Sahayak AI Multi-Agent API",
    description="Intelligent Multi-Agent Platform API powering Vidya (Student), Krishi (Farmer), Gyan (Knowledge), and Career Sahayak.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Enable CORS for local and production web clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount specialized agent routers
app.include_router(student.router, prefix="/api")
app.include_router(farmer.router, prefix="/api")
app.include_router(knowledge.router, prefix="/api")
app.include_router(career.router, prefix="/api")
app.include_router(chat.router, prefix="/api")

@app.get("/")
def root():
    return {
        "platform": "Sahayak AI",
        "tagline": "Empowering Education & Rural Communities via Specialized Multi-Agent Intelligence",
        "version": "1.0.0",
        "docs": "/docs",
        "agents": [
            {"id": "student", "name": "Vidya Sahayak", "focus": "Scholarships, Timetables, Study Roadmaps"},
            {"id": "farmer", "name": "Krishi Sahayak", "focus": "Govt Schemes, 4-Step Eligibility, Subsidies"},
            {"id": "knowledge", "name": "Gyan Sahayak", "focus": "PDF Summarization, CSV Analytics, Doc Q&A"},
            {"id": "career", "name": "Career Sahayak", "focus": "ATS Resume Audit, Mock Interview, Roadmaps"}
        ]
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "Sahayak AI API"}
