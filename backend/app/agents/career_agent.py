import json
import re
from pathlib import Path
from typing import Dict, Any, List, Optional
from .base_agent import BaseAgent
from ..config import settings
from ..services.llm_service import llm_service
from ..models.schemas import ResumeAnalyzeRequest, MockInterviewRequest, InterviewEvaluateRequest

class CareerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_id="career",
            name="Career Sahayak (करियर सहायक)",
            description="Specialized career coach: ATS resume reviewer, interactive mock interview simulator, and skill development roadmap advisor."
        )
        self.roadmaps = self._load_roadmaps()

    def _load_roadmaps(self) -> List[Dict[str, Any]]:
        file_path = settings.CAREER_ROADMAPS_FILE
        if file_path.exists():
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                pass
        return []

    def get_system_prompt(self, language: str = "en") -> str:
        lang_directive = {
            "hi": "आप 'करियर सहायक' (Career Sahayak) हैं, एक उच्च स्तरीय पेशेवर करियर सलाहकार। छात्रों और स्नातकों को बायोडाटा (Resume) सुधारने, साक्षात्कार (Interview) की तैयारी और करियर विकास में मार्गदर्शन करें।",
            "mr": "तुम्ही 'करियर सहायक' (Career Sahayak) आहात, व्यावसायिक करियर मार्गदर्शक. विद्यार्थ्यांना बायोडाटा सुधारणा, मुलाखतीची तयारी आणि कौशल्य विकासात मदत करा.",
            "en": "You are 'Career Sahayak', an expert career strategist and technical mentor. Provide constructive, industry-grade resume audits, mock interview assessments, and clear upskilling roadmaps."
        }.get(language, "You are 'Career Sahayak', a career strategist.")

        return f"""{lang_directive}
Your expertise includes:
1. ATS (Applicant Tracking System) resume optimization, keyword matching, action verbs (e.g. 'Architected', 'Spearheaded', 'Optimized'), and metrics (XYZ format: Accomplished X, measured by Y, by doing Z).
2. Realistic mock interview simulation for Tech (Frontend, FullStack, AI/ML, Data Analyst), Agri-Tech, Core Engineering, and Management roles.
3. Constructive evaluation of user answers with scoring (out of 100), key missed technical terms, and high-scoring sample answers.
4. Step-by-step career transition roadmaps and project ideas with high market value.
"""

    def analyze_resume(self, req: ResumeAnalyzeRequest) -> Dict[str, Any]:
        """
        Evaluates resume text for ATS compliance, clarity, impact metrics, and keywords for target role.
        """
        text = req.resume_text
        role = req.target_role or "Software Engineer"
        
        # Simple heuristic keyword checks
        target_role_keywords = {
            "Software Engineer": ["python", "javascript", "react", "sql", "git", "api", "docker", "algorithms", "system design", "testing"],
            "AI / Machine Learning": ["python", "machine learning", "pytorch", "tensorflow", "pandas", "numpy", "deep learning", "nlp", "rag", "scikit-learn"],
            "Data Analyst": ["sql", "excel", "power bi", "tableau", "python", "data visualization", "pandas", "kpi", "statistics", "reporting"],
            "Agri-Tech": ["iot", "sensors", "gis", "remote sensing", "drone", "python", "supply chain", "precision agriculture", "soil analysis"]
        }

        keywords = target_role_keywords.get(role, ["communication", "project management", "problem solving", "analysis", "leadership", "technical skills"])
        
        found_keywords = [kw for kw in keywords if kw in text.lower()]
        missing_keywords = [kw for kw in keywords if kw not in text.lower()]

        # Heuristic ATS score calculation
        base_score = 65
        base_score += min(len(found_keywords) * 4, 25)
        if any(char.isdigit() for char in text): # Has metrics/numbers
            base_score += 5
        if "@" in text or "github" in text.lower() or "linkedin" in text.lower():
            base_score += 5
        ats_score = min(95, max(40, base_score))

        prompt = f"""Perform a comprehensive ATS and Content Audit for this candidate's resume applying for the position of **{role}** ({req.experience_level}).

Candidate's Resume Text:
\"\"\"
{text[:4000]}
\"\"\"

Please provide a detailed review in the following JSON-compatible markdown structure:
1. 🎯 **ATS Compatibility & Format Rating**
2. 💪 **Key Strengths & High-Impact Bullets**
3. ⚠️ **Critical Missing Elements / Keywords for {role}**
4. 🚀 **Step-by-Step Actionable Recommendations to reach a 90+ Score**
5. ✍️ **Sample High-Impact Rewrite for 1-2 bullet points (using XYZ format)**
"""

        ai_review = llm_service.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt=self.get_system_prompt(),
            temperature=0.4
        )

        return {
            "target_role": role,
            "experience_level": req.experience_level,
            "ats_score": ats_score,
            "found_keywords": found_keywords,
            "missing_keywords": missing_keywords,
            "detailed_feedback": ai_review
        }

    def generate_interview_questions(self, req: MockInterviewRequest) -> Dict[str, Any]:
        """
        Generates realistic technical and behavioral interview questions for a selected role.
        """
        prompt = f"""Generate {req.num_questions} high-yield interview questions for the role: **{req.role}** (Difficulty: {req.difficulty}, Topic: {req.topic}).
For each question, provide:
1. The question text.
2. Why interviewers ask this question (Intent).
3. 2-3 key technical concepts or keywords expected in a top-tier answer.
"""
        questions_text = llm_service.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt=self.get_system_prompt(),
            temperature=0.5
        )

        return {
            "role": req.role,
            "difficulty": req.difficulty,
            "questions_output": questions_text
        }

    def evaluate_interview_answer(self, req: InterviewEvaluateRequest) -> Dict[str, Any]:
        """
        Scores candidate's response to an interview question and provides immediate feedback.
        """
        prompt = f"""Role: {req.target_role}
Interview Question: {req.question}
Candidate's Answer:
\"\"\"
{req.user_answer}
\"\"\"

Evaluate the answer thoroughly:
1. 💯 **Score (out of 100)**: Give a realistic score based on technical depth, clarity, and structure (STAR method).
2. ✅ **What was done well**: Highlights of the response.
3. ❌ **Gaps or missed concepts**: What was omitted or could be deeper?
4. 🌟 **Model Answer / Ideal Response**: Provide a concise, 95/100 model answer that would impress a hiring manager.
"""
        evaluation = llm_service.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt=self.get_system_prompt(),
            temperature=0.3
        )

        # Extract score if possible
        score_match = re.search(r"(\b\d{2,3}\b)\s*(?:/|\s*out of\s*)\s*100", evaluation, re.IGNORECASE)
        score = int(score_match.group(1)) if score_match else 78

        return {
            "question": req.question,
            "user_answer": req.user_answer,
            "score": score,
            "feedback": evaluation
        }

    def get_roadmaps(self) -> List[Dict[str, Any]]:
        return self.roadmaps

    def get_suggested_actions(self, last_query: str, language: str = "en") -> List[str]:
        if language == "hi":
            return [
                "मेरे रिज्यूमे का ATS स्कोर कैसे सुधारें?",
                "फुल स्टैक डेवलपर के लिए मॉक इंटरव्यू प्रश्न दें",
                "AI और मशीन लर्निंग का करियर रोडमैप समझाएं"
            ]
        elif language == "mr":
            return [
                "रेझ्युमे अधिक प्रभावी कसा बनवायचा?",
                "डेटा ॲनालिस्ट साठी मुलाखतीचे प्रश्न द्या",
                "सॉफ्टवेअर इंजिनिअरिंग करिअर रोडमॅप"
            ]
        return [
            "How can I optimize my resume for ATS screening?",
            "Start a mock interview for AI/ML Engineer",
            "Show me the step-by-step Full Stack Web Developer roadmap",
            "What projects should I build to land a Data Analyst internship?"
        ]

career_agent = CareerAgent()
