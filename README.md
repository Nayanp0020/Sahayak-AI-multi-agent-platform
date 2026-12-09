# 🇮🇳 Sahayak AI (सहायक AI)

### *A Multi-Agent Platform for Education, Agriculture & Rural Empowerment*

Final year project by Nayan Pawar. Built solo.

---

## 🌟 Overview

**Sahayak AI** is a multi-agent AI platform for India's students, farmers, and rural communities. Instead of one generic chatbot that often hallucinates public policies, it has **4 domain-specific agents**. Each one uses verified JSON datasets and plain-code calculators for facts and scores. The LLM is used only for explanations and chat.

It supports **English, हिन्दी and मराठी**.

![Sahayak AI Dashboard](docs/screenshots/Screenshot%202026-12-06%20201909.png)

![Sahayak AI Agents](docs/screenshots/Screenshot%202026-12-06%20201924.png)

---

## 🏗️ Architecture

```text
                    ┌─────────────────────────────┐
                    │      React 18 Frontend      │
                    │   (Vite + CSS3 Design)      │
                    └──────────────┬──────────────┘
                                   │ REST / JSON (with local fallback)
                                   ▼
                    ┌─────────────────────────────┐
                    │       FastAPI Backend       │
                    │   (Uvicorn + Python 3.10+)  │
                    └──────────────┬──────────────┘
                                   │
        ┌──────────────────────────┼──────────────────────────┐
        ▼                          ▼                          ▼
┌─────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│   Agent Management  │  │   Shared Services    │  │    Knowledge Base    │
│ - Vidya (Student)   │  │ - Groq / Llama LLM   │  │ - Scholarships JSON  │
│ - Krishi (Farmer)   │  │ - RAG service        │  │ - Farmer Schemes JSON│
│ - Gyan (Knowledge)  │  │ - PDF/CSV parser     │  │ - Career Roadmaps    │
│ - Career            │  │ - Multilingual       │  │ - Sample Reports     │
└─────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

**Key design choices**

- **Base agent.** All agents inherit from `base_agent.py`, so adding a new agent takes very little code.
- **The LLM never decides facts.** Scholarship filtering, scheme eligibility and ATS scores come from verified JSON data and plain Python. The LLM only explains the result and handles chat. This reduces hallucinations.
- **Resilient fallback.** If the Groq API key is missing or a call fails, `llm_service.py` falls back to local data and template answers instead of crashing.

---

## 🤖 The Four Agents

### 1. 🎓 Vidya Sahayak (विद्या सहायक): Student Agent
- **Scholarship Matcher**: filters 25+ central and state scholarships (NSP, AICTE Pragati, PMSS, MahaDBT EBC, DST INSPIRE, Tata Trusts) by education level, income limit and gender.
- **Timetable Generator**: weekly study schedules weighted by subject difficulty, with Pomodoro breaks.
- **Pomodoro Task Planner**: 25m focus / 5m break timer and milestone checklist.
- **Vidya AI Chat**: multilingual academic mentor.

### 2. 🌾 Krishi Sahayak (कृषि सहायक): Farmer Agent
- **Scheme Explorer**: PM-KISAN, PMFBY, PM-KUSUM, KCC and micro-irrigation subsidies.
- **4-Step Eligibility Wizard**: eligibility percentage based on land size, crops, water source and exclusions.
- **Documents & Portal Guides**: printable checklists (7/12, Aadhaar e-KYC, Bank DBT seeding) and portal walkthroughs.
- **Krishi AI Chat**: conversational agricultural advisor.

### 3. 📚 Gyan Sahayak (ज्ञान सहायक): Knowledge Agent
- **Document Reader & Summarizer**: summarizes PDF, TXT and markdown files into a TL;DR, key takeaways and action items.
- **CSV Data Profiler**: computes averages, sums, mins and maxes, and writes a short data story.
- **Document Q&A (RAG)**: answers questions grounded in the document text, with citation snippets.

### 4. 💼 Career Sahayak (करियर सहायक): Career Agent
- **ATS Resume Analyzer**: ATS score out of 100, missing keywords and rewrite suggestions.
- **Mock Interview Room**: technical and behavioral questions, answer scoring and model answers.
- **Career Roadmaps**: step-by-step tracks for AI/ML, Full Stack, Agri-Tech and Data Analytics.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Lucide Icons, CSS3, Google Fonts (Outfit & Inter) |
| **Backend** | Python 3.10+, FastAPI, Uvicorn, Pydantic v2 |
| **AI / LLM** | Groq API (Llama models) |
| **RAG & Parsing** | Document chunking and similarity search, PyPDF, CSV DictReader |
| **Localization** | English, Hindi, Marathi |

---

## 🚀 Quick Start

**Prerequisites:** Python 3.10+, Node.js 18+ and npm.

### 1. Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt

# Optional: add your Groq API key to .env
# Without it, the app runs on local datasets and fallback answers
cp .env.example .env

python run_backend.py
```

- Backend: http://localhost:8000
- API docs (Swagger): http://localhost:8000/docs

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

- Frontend: http://localhost:3000 (or http://localhost:5173)

On Windows you can also run `start_all.bat`.

---

## 📂 Project Structure

```text
sahayak-ai/
├── datasets/
│   ├── scholarships.json
│   ├── farmer_schemes.json
│   ├── career_roadmaps.json
│   └── sample_docs/
│       ├── crop_production_report.csv
│       └── national_education_policy_summary.txt
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI entrypoint with CORS
│   │   ├── config.py                # App configuration and paths
│   │   ├── models/schemas.py        # Pydantic models
│   │   ├── services/
│   │   │   ├── llm_service.py       # Groq client + fallback
│   │   │   ├── rag_service.py       # Chunking and similarity search
│   │   │   └── doc_parser.py        # PDF and CSV profiler
│   │   ├── agents/
│   │   │   ├── base_agent.py
│   │   │   ├── student_agent.py     # Vidya Sahayak
│   │   │   ├── farmer_agent.py      # Krishi Sahayak
│   │   │   ├── knowledge_agent.py   # Gyan Sahayak
│   │   │   └── career_agent.py      # Career Sahayak
│   │   └── routers/
│   │       ├── student.py
│   │       ├── farmer.py
│   │       ├── knowledge.py
│   │       ├── career.py
│   │       └── chat.py
│   ├── requirements.txt
│   └── run_backend.py
├── frontend/
│   ├── src/
│   │   ├── context/                 # Language and theme
│   │   ├── components/              # Navbar, Footer, AgentChatWidget
│   │   ├── pages/                   # Home, Student, Farmer, Knowledge, Career, About
│   │   ├── services/                # API client with mock fallback
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🌍 Multilingual Support

Users can switch between English, हिन्दी and मराठी. Navigation, scheme descriptions, eligibility questions and AI responses adapt to the selected language.

---

## 🤝 How This Was Built

I designed the architecture myself: the four agents, the base agent, the language router, and the rule that facts and scores come from data and code, not from the LLM. I used AI tools (Claude and ChatGPT) as pair programmers to write most of the code from my design and prompts, and I reviewed and tested it. The frontend design and flow are my own.
