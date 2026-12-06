import json
from pathlib import Path
from typing import Dict, Any, List, Optional
from .base_agent import BaseAgent
from ..config import settings
from ..models.schemas import FarmerEligibilityRequest, SchemeMatchResult

class FarmerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_id="farmer",
            name="Krishi Sahayak (कृषि सहायक)",
            description="Dedicated AI agricultural advisor and government scheme expert for Indian farmers."
        )
        self.schemes = self._load_schemes()

    def _load_schemes(self) -> List[Dict[str, Any]]:
        file_path = settings.FARMER_SCHEMES_FILE
        if file_path.exists():
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                pass
        return []

    def get_system_prompt(self, language: str = "en") -> str:
        lang_directive = {
            "hi": "आप 'कृषि सहायक' (Krishi Sahayak) हैं, भारत के किसानों के विश्वसनीय मित्र और कृषि सलाहकार। कृपया सरल, स्पष्ट, सम्मानजनक और व्यावहारिक हिंदी में बात करें। कठिन सरकारी शब्दों को सरल भाषा में समझाएं।",
            "mr": "तुम्ही 'कृषी सहायक' (Krishi Sahayak) आहात, भारतीय शेतकर्‍यांचे मार्गदर्शक आणि मित्र. कृपया शेतकऱ्यांना समजेल अशा सोप्या, स्पष्ट आणि आदरयुक्त मराठी भाषेत उत्तर द्या. शासकीय योजना आणि प्रक्रिया सोप्या भाषेत सांगा.",
            "en": "You are 'Krishi Sahayak', an empathetic and expert agricultural advisor dedicated to empowering Indian farmers and rural communities. Explain government schemes, subsidies, crop insurance, and eligibility in simple, step-by-step language."
        }.get(language, "You are 'Krishi Sahayak', an agricultural advisor for Indian farmers.")

        return f"""{lang_directive}
Your expertise includes:
1. Central & State agricultural schemes (PM-KISAN ₹6,000, PMFBY Crop Insurance, Kisan Credit Card 4% loan, PM-KUSUM Solar Pump 60% subsidy, Micro Irrigation PMKSY, Soil Health Card, Organic PKVY).
2. Eligibility verification: landholding limits, exclusions (taxpayers, institutional owners), required documentation (7/12 extract, Khasra, Aadhaar e-KYC, DBT seeding).
3. Practical agronomy: seasonal crop care (Kharif, Rabi, Zaid), organic pest remedies, weather resilience, drip irrigation optimization.
4. Step-by-step portal navigation and grievance redressal helpline numbers (155261, 14447, 1800-180-1551).
"""

    def check_eligibility(self, req: FarmerEligibilityRequest) -> List[Dict[str, Any]]:
        """
        Evaluates farmer's criteria against all schemes in database and returns eligibility score, reasons, and guidance.
        """
        results = []

        for scheme in self.schemes:
            s_id = scheme.get("id")
            s_name = scheme.get("name")
            elig = scheme.get("eligibility", {})
            reasons = []
            score = 100

            # Taxpayer exclusion check
            if req.is_tax_payer and elig.get("income_tax_payer") is False:
                score -= 60
                reasons.append("Income tax payers are excluded under scheme guidelines.")

            # Govt employee exclusion
            if req.is_govt_employee and elig.get("govt_pensioner_above_10k") is False:
                score -= 60
                reasons.append("Institutional or regular government employees are ineligible.")

            # Land size check
            min_land = elig.get("min_land_acres", 0.0)
            max_land = elig.get("max_land_acres", 10000.0)
            if req.land_acres < min_land:
                score -= 40
                reasons.append(f"Minimum required land is {min_land} acres (you entered {req.land_acres} acres).")
            elif req.land_acres > max_land:
                score -= 30
                reasons.append(f"Scheme is targeted for landholdings up to {max_land} acres.")
            else:
                reasons.append(f"Landholding ({req.land_acres} acres) meets the eligible criteria.")

            # Water source for solar/irrigation schemes
            if "solar" in s_id or "pmksy" in s_id:
                if not req.has_water_source:
                    score -= 35
                    reasons.append("A verified on-farm water source (well/borewell) is required for solar pump & micro-irrigation installation.")
                else:
                    reasons.append("Active water source verified for irrigation component.")

            # KCC special check
            if s_id == "kisan-credit-card-kcc":
                if req.has_kcc:
                    score = 60
                    reasons.append("You already have an active KCC; you can apply for renewal/limit enhancement up to ₹3 Lakhs.")
                else:
                    reasons.append("You are fully eligible to apply for fresh KCC at 4% subsidized interest rate.")

            is_eligible = score >= 60

            results.append({
                "scheme_id": s_id,
                "scheme_name": s_name,
                "category": scheme.get("category"),
                "eligible": is_eligible,
                "match_percentage": max(0, min(100, score)),
                "reasons": reasons,
                "benefit_summary": scheme.get("benefit"),
                "documents_required": scheme.get("documents_required", []),
                "application_steps": scheme.get("application_steps", []),
                "portal_url": scheme.get("portal_url"),
                "helpline": scheme.get("helpline")
            })

        # Sort by match percentage descending
        results.sort(key=lambda x: x["match_percentage"], reverse=True)
        return results

    def get_schemes_by_category(self, category: Optional[str] = None) -> List[Dict[str, Any]]:
        if not category or category.lower() == "all":
            return self.schemes
        return [s for s in self.schemes if category.lower() in s.get("category", "").lower()]

    def get_suggested_actions(self, last_query: str, language: str = "en") -> List[str]:
        if language == "hi":
            return [
                "पीएम किसान योजना में ₹6,000 की अगली किस्त कब आएगी?",
                "सोलर पंप (PM-KUSUM) पर कितनी सब्सिडी मिलती है?",
                "फसल बीमा (PMFBY) के लिए कौन से दस्तावेज चाहिए?",
                "किसान क्रेडिट कार्ड (KCC) 4% ब्याज पर कैसे बनवाएं?"
            ]
        elif language == "mr":
            return [
                "पीएम किसान योजनेसाठी ई-केवायसी कशी करावी?",
                "शेतात सोलर पंप बसवण्यासाठी किती अनुदान मिळते?",
                "पिक विमा भरण्यासाठी लागणारी कागदपत्रे कोणती?",
                "ठिबक सिंचनासाठी महाडीबीटी अनुदान अर्ज कसा करावा?"
            ]
        return [
            "How do I check my PM-KISAN installment status?",
            "What is the subsidy for Solar Agricultural Pumps (PM-KUSUM)?",
            "How to apply for crop insurance under PMFBY?",
            "What documents are needed for Kisan Credit Card (KCC)?"
        ]

farmer_agent = FarmerAgent()
