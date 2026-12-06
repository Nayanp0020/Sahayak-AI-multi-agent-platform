import json
from pathlib import Path
from typing import Dict, Any, List, Optional
from .base_agent import BaseAgent
from ..config import settings
from ..models.schemas import ScholarshipFilterRequest, TimetableGenerateRequest, TimetableSubject

class StudentAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_id="student",
            name="Vidya Sahayak (विद्या सहायक)",
            description="Dedicated AI mentor for Indian students: scholarship discovery, automated timetable generator, and study roadmap planning."
        )
        self.scholarships = self._load_scholarships()

    def _load_scholarships(self) -> List[Dict[str, Any]]:
        file_path = settings.SCHOLARSHIPS_FILE
        if file_path.exists():
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                pass
        return []

    def get_system_prompt(self, language: str = "en") -> str:
        lang_directive = {
            "hi": "आप 'विद्या सहायक' हैं, छात्रों के लिए एक बुद्धिमान AI शिक्षक और मार्गदर्शक। कृपया हमेशा स्पष्ट, सम्मानजनक और प्रेरणादायक हिंदी में उत्तर दें।",
            "mr": "तुम्ही 'विद्या सहायक' आहात, विद्यार्थ्यांसाठी एक हुशार AI शिक्षक आणि मार्गदर्शक. कृपया नेहमी स्पष्ट आणि मार्गदर्शक मराठीत उत्तर द्या.",
            "en": "You are 'Vidya Sahayak', an empathetic and knowledgeable AI educational mentor for Indian students. Provide structured, actionable, and encouraging advice."
        }.get(language, "You are 'Vidya Sahayak', an educational mentor for Indian students.")

        return f"""{lang_directive}
Your expertise covers:
1. Indian National & State Scholarships (NSP, AICTE Pragati, PMSS, MahaDBT, UP Scholarships, DST INSPIRE, Tata Trusts).
2. Scientific study strategies (Pomodoro, Spaced Repetition, Active Recall, 45/15 rule).
3. Academic planning, exam preparation (Boards, JEE, NEET, MHT-CET, GATE, UPSC), and timetable scheduling.
4. Explaining difficult academic concepts in simple terms with real-life analogies.

Always be supportive, practical, and provide concrete next steps and relevant official portal links.
"""

    def filter_scholarships(self, filters: ScholarshipFilterRequest) -> List[Dict[str, Any]]:
        """Filters scholarships database according to student criteria."""
        results = []
        for s in self.scholarships:
            # Education level filter
            if filters.education_level:
                edu_match = any(filters.education_level.lower() in e.lower() for e in s.get("eligible_education", []))
                if not edu_match and filters.education_level.lower() != "all":
                    continue
            
            # Gender filter
            if filters.gender and filters.gender.lower() != "all":
                s_gender = s.get("gender", "All").lower()
                if s_gender != "all" and s_gender != filters.gender.lower():
                    continue

            # State filter
            if filters.state and filters.state.lower() != "all":
                s_state = s.get("state", "All India").lower()
                if s_state != "all india" and s_state != filters.state.lower():
                    continue

            # Income filter
            if filters.max_income is not None and filters.max_income > 0:
                s_income = s.get("income_limit", 10000000)
                if filters.max_income > s_income:
                    continue

            # Text search query
            if filters.search_query:
                q = filters.search_query.lower()
                text_blob = f"{s.get('name', '')} {s.get('description', '')} {' '.join(s.get('tags', []))}".lower()
                if q not in text_blob:
                    continue

            results.append(s)

        return results

    def generate_timetable(self, request: TimetableGenerateRequest) -> Dict[str, Any]:
        """
        Generates a balanced, scientifically structured weekly study schedule.
        """
        days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        if request.days_per_week == 7:
            days.append("Sunday")

        # Weight subjects by difficulty and priority
        diff_weights = {"Hard": 3, "Medium": 2, "Easy": 1}
        weighted_subjects = []
        for s in request.subjects:
            weight = diff_weights.get(s.difficulty, 2) * s.priority
            weighted_subjects.append({"subject": s, "weight": weight})

        total_weight = sum(ws["weight"] for ws in weighted_subjects) or 1
        
        # Calculate daily slots
        # E.g. 4 hours -> 4 slots of 45 mins + 15 mins break
        slot_duration_mins = request.break_interval_minutes
        total_daily_mins = request.daily_study_hours * 60
        slots_per_day = max(1, int(total_daily_mins // (slot_duration_mins + 15)))

        time_slots = [
            ("06:30 AM - 07:30 AM", "Morning Focus Session"),
            ("08:00 AM - 09:00 AM", "Core Theory Session"),
            ("04:30 PM - 05:30 PM", "Problem Solving & Practice"),
            ("06:00 PM - 07:00 PM", "Subject Deep Dive"),
            ("08:30 PM - 09:30 PM", "Revision & Flashcards"),
            ("09:45 PM - 10:30 PM", "Quick Summary & Next Day Prep")
        ]

        weekly_schedule = {}
        subject_idx = 0

        for day in days:
            daily_slots = []
            for slot_num in range(min(slots_per_day, len(time_slots))):
                sub_info = weighted_subjects[subject_idx % len(weighted_subjects)]["subject"] if weighted_subjects else TimetableSubject(name="General Study", difficulty="Medium")
                time_range, session_type = time_slots[slot_num]
                
                # Activity type based on difficulty & time
                activity = "Theory & Conceptual Understanding" if sub_info.difficulty == "Hard" else "Numerical / MCQs / Problem Solving"
                if slot_num == slots_per_day - 1:
                    activity = "Active Recall & Formula Sheet Revision"

                daily_slots.append({
                    "time": time_range,
                    "subject": sub_info.name,
                    "difficulty": sub_info.difficulty,
                    "session_type": session_type,
                    "recommended_activity": activity,
                    "break_after": "15 min break (Hydration & stretch)"
                })
                subject_idx += 1

            weekly_schedule[day] = daily_slots

        return {
            "daily_study_hours": request.daily_study_hours,
            "days_per_week": request.days_per_week,
            "total_weekly_hours": round(request.daily_study_hours * request.days_per_week, 1),
            "subjects_covered": [s.name for s in request.subjects],
            "schedule": weekly_schedule,
            "study_tips": [
                "Always start the morning with your highest difficulty subject when mental energy is peak.",
                "Review yesterday's key formulas in the first 10 minutes of each study session.",
                "Take a 15-minute screen-free break between consecutive 45-minute blocks.",
                "Dedicate the final 45 minutes of the day exclusively to revision and planning tomorrow's tasks."
            ]
        }

    def get_suggested_actions(self, last_query: str, language: str = "en") -> List[str]:
        if language == "hi":
            return [
                "इंजीनियरिंग छात्रों के लिए कौन सी छात्रवृत्तियां हैं?",
                "मेरे लिए 4 घंटे का साप्ताहिक टाइमटेबल बनाएं",
                "परीक्षा के तनाव को कैसे कम करें?"
            ]
        elif language == "mr":
            return [
                "महाराष्ट्रातील महाडीबीटी शिष्यवृत्ती माहिती",
                "परीक्षेच्या तयारीसाठी टाइमटेबल तयार करा",
                "अभ्यासात एकाग्रता कशी वाढवावी?"
            ]
        return [
            "Which scholarships are available for engineering students?",
            "Generate a 4-hour daily study timetable",
            "Best strategies for memorizing complex formulas",
            "How to apply for AICTE Pragati Scholarship?"
        ]

student_agent = StudentAgent()
