# 🇮🇳 Sahayak AI (सहायक AI)
### *An Intelligent Multi-Agent Platform for Education, Agriculture & Rural Empowerment*

---

## 🌟 Overview

**Sahayak AI** is a specialized, multi-agent AI platform built for India's students, farmers, and rural communities. Rather than relying on a single, generic chatbot that frequently hallucinates public policies, Sahayak AI provides **4 domain-specialized AI assistants**, each equipped with verified databases, algorithmic calculators, and multilingual support (**English, हिन्दी, मराठी**).

```
![Sahayak AI Dashboard](docs/screenshots/Screenshot%202026-12-06%20201909.png)

![Sahayak AI Agents](docs/screenshots/Screenshot%202026-12-06%20201924.png)
                                  ┌─────────────────────────────┐
                                  │      React 18 Frontend      │
                                  │  (Vite + CSS3 Design System)│
                                  └──────────────┬──────────────┘
                                                 │
                                                 │ REST / JSON (with local fallback)
                                                 ▼
                                  ┌─────────────────────────────┐
                                  │       FastAPI Backend       │
                                  │  (Uvicorn + Python 3.10+)   │
                                  └──────────────┬──────────────┘
                                                 │
                ┌────────────────────────────────┼────────────────────────────────┐
                │                                │                                │
                ▼                                ▼                                ▼
   ┌───────────────────────────┐    ┌──────────────────────────┐    ┌──────────────────────────┐
   │    Agent Management       │    │      Shared Services     │    │      Knowledge Base      │
   │  - Vidya (Student) Agent  │    │  - Groq / Llama 3 LLM    │    │  - Scholarships JSON     │
   │  - Krishi (Farmer) Agent  │    │  - FAISS Vector RAG      │    │  - Agri Schemes JSON     │
   │  - Gyan (Knowledge) Agent │    │  - PDF/CSV Doc Parser    │    │  - Career Roadmaps JSON  │
   │  - Career Agent           │    │  - Multilingual Engine   │    │  - Sample Reports        │
   └───────────────────────────┘    └──────────────────────────┘    └──────────────────────────┘
```

---

## 🤖 The Four Core AI Agents

### 1. 🎓 Vidya Sahayak (विद्या सहायक) - Student Agent
* **Scholarship Matcher**: Filter 25+ verified central and state scholarships (NSP, AICTE Pragati, PMSS, MahaDBT EBC, DST INSPIRE, Tata Trusts) by education level, income limits, and gender.
* **Automated Timetable Generator**: Generates balanced, slot-by-slot weekly study schedules weighted by subject difficulty with Pomodoro breaks.
* **Pomodoro Task Planner**: 25m focus / 5m break timer and milestone checklist.
* **Vidya AI Chat**: Multilingual academic mentor.

### 2. 🌾 Krishi Sahayak (कृषि सहायक) - Farmer Agent
* **Scheme Explorer**: Explore PM-KISAN, PMFBY (Crop Insurance), PM-KUSUM (Solar Pumps), KCC (4% loans), and Micro-Irrigation subsidies.
* **4-Step Eligibility Wizard**: Calculates exact eligibility percentages based on land size, crops, water source, and statutory exclusions.
* **Required Documents & Portal Guides**: Printable document checklists (7/12, Aadhaar e-KYC, Bank DBT seeding) and official portal walkthroughs.
* **Krishi AI Chat**: Conversational agricultural advisor with speech simulation.

### 3. 📚 Gyan Sahayak (ज्ञान सहायक) - Knowledge Agent
* **Document Reader & Summarizer**: Summarizes uploaded PDFs, TXT, or markdown reports into Executive TL;DRs, Key Takeaways, and Action Items.
* **CSV Data Profiler**: Automatically computes statistical metrics (averages, sums, mins/maxs) and writes data stories from tabular files.
* **Document Q&A (RAG)**: Ask questions strictly grounded in document text with citation snippets.

### 4. 💼 Career Sahayak (करियर सहायक) - Career Agent
* **ATS Resume Analyzer**: Computes ATS compatibility scores out of 100, detects missing keywords, and suggests XYZ-format rewrites.
* **AI Mock Interview Room**: Generates technical and behavioral questions for selected roles, scores candidate answers, and provides model answers.
* **Career Roadmaps**: Visual step-by-step career tracks for AI/ML, Full Stack Web Development, Agri-Tech, and Data Analytics.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Lucide Icons, Modern CSS3, Google Fonts (Outfit & Inter) |
| **Backend** | Python 3.10+, FastAPI, Uvicorn, Pydantic v2 |
| **AI / LLM** | Groq API (`llama-3.1-8b-instant` / `llama3-70b-8192`), LangChain |
| **RAG & Search** | Vector chunking & similarity search, PyPDF, CSV DictReader |
| **Localization** | Trilingual engine for English, Hindi (हिन्दी), and Marathi (मराठी) |

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

---

### Step 1: Start Backend (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# (Optional) Set your Groq API Key in .env
# If omitted, Sahayak AI automatically runs with intelligent local datasets
cp .env.example .env

# Run FastAPI server
python run_backend.py
```
* Backend will be live on `http://localhost:8000`
* Interactive API Documentation (Swagger): `http://localhost:8000/docs`

---

### Step 2: Start Frontend (React + Vite)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
* Frontend will be live on `http://localhost:3000` (or `http://localhost:5173`)

---

## 📂 Project Directory Structure

```text
sahayak-ai/
├── datasets/                        # Curated Knowledge Datasets
│   ├── scholarships.json            # 25+ verified scholarships database
│   ├── farmer_schemes.json          # 20+ central & state agricultural schemes
│   ├── career_roadmaps.json         # Career learning milestones & projects
│   └── sample_docs/                 # Sample CSV & text reports for Gyan Sahayak
│       ├── crop_production_report.csv
│       └── national_education_policy_summary.txt
├── backend/                         # FastAPI Multi-Agent Backend
│   ├── app/
│   │   ├── main.py                  # FastAPI entrypoint with CORS
│   │   ├── config.py                # App configuration & paths
│   │   ├── models/schemas.py        # Pydantic request/response models
│   │   ├── services/
│   │   │   ├── llm_service.py       # Groq client + resilient smart fallback
│   │   │   ├── rag_service.py       # Document chunking & similarity search
│   │   │   └── doc_parser.py        # PDF & CSV statistical profiler
│   │   ├── agents/                  # 4 Specialized Agents
│   │   │   ├── base_agent.py
│   │   │   ├── student_agent.py     # Vidya Sahayak
│   │   │   ├── farmer_agent.py      # Krishi Sahayak
│   │   │   ├── knowledge_agent.py   # Gyan Sahayak
│   │   │   └── career_agent.py      # Career Sahayak
│   │   └── routers/                 # API Endpoints
│   │       ├── student.py
│   │       ├── farmer.py
│   │       ├── knowledge.py
│   │       ├── career.py
│   │       └── chat.py
│   ├── requirements.txt
│   └── run_backend.py
├── frontend/                        # React 18 User Interface
│   ├── src/
│   │   ├── context/                 # Language (EN/HI/MR) & Theme (Dark/Light)
│   │   ├── components/              # Navbar, Footer, AgentChatWidget
│   │   ├── pages/                   # Home, Student, Farmer, Knowledge, Career, About
│   │   ├── services/                # API client with auto-mock fallback
│   │   └── index.css                # Glassmorphism, animations & design system
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🌍 Multilingual Support

Sahayak AI allows real-time switching between:
* 🇬🇧 **English**
* 🇮🇳 **हिन्दी (Hindi)**
* 🚩 **मराठी (Marathi)**

The entire navigation, scheme descriptions, eligibility questionnaires, and AI responses dynamically adapt to the selected language.

---

## 📜 License & Acknowledgments
Built with ❤️ for Indian students, farmers, and rural innovation. Open-source under the MIT License.
