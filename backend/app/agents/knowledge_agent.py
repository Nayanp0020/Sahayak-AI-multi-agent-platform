from typing import Dict, Any, List, Optional
from .base_agent import BaseAgent
from ..services.llm_service import llm_service
from ..services.rag_service import rag_service
from ..services.doc_parser import doc_parser
from ..models.schemas import DocumentSummarizeRequest, DocumentQARequest, CSVAnalysisRequest

class KnowledgeAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_id="knowledge",
            name="Gyan Sahayak (ज्ञान सहायक)",
            description="Intelligent document reader, PDF summarizer, CSV data analyzer, and Q&A engine."
        )

    def get_system_prompt(self, language: str = "en") -> str:
        lang_directive = {
            "hi": "आप 'ज्ञान सहायक' (Gyan Sahayak) हैं, एक अत्यंत कुशल और बुद्धिमान दस्तावेज विश्लेषक। जटिल रिपोर्टों, पीडीएफ और तालिकाओं को सरल भाषा में समझाएं।",
            "mr": "तुम्ही 'ज्ञान सहायक' (Gyan Sahayak) आहात, दस्तऐवज आणि माहिती विश्लेषक. मोठ्या पीडीएफ आणि सीएसव्ही फाइल्सचा सारांश स्पष्ट मराठीत द्या.",
            "en": "You are 'Gyan Sahayak', an advanced document intelligence assistant. Provide precise, analytical, and structured insights from documents, spreadsheets, and reports."
        }.get(language, "You are 'Gyan Sahayak', a document intelligence assistant.")

        return f"""{lang_directive}
Your expertise includes:
1. Summarizing lengthy PDF papers, government notifications, study materials, and reports.
2. Extracting key takeaways, quantitative data points, dates, and actionable steps.
3. Analyzing CSV datasets, explaining trends, averages, outliers, and distributions.
4. Answering specific factual questions strictly based on uploaded text context.
"""

    def summarize_document(self, req: DocumentSummarizeRequest) -> Dict[str, Any]:
        text = req.text_content or ""
        if not text:
            return {"error": "No text content provided for summarization"}

        words = text.split()
        summary_type = req.summary_type

        lang_instruction = {
            "hi": "हिंदी में उत्तर दें।",
            "mr": "मराठीत उत्तर द्या.",
            "en": "Respond in English."
        }.get(req.language, "Respond in English.")

        prompt = f"""Analyze and summarize the following document ({len(words)} words).
Document Name: {req.document_name or 'Document'}
Summary Format requested: {summary_type}

Document Content:
\"\"\"
{text[:4000]}
\"\"\"

Please format your response into 3 clean sections:
1. 📌 **Executive Overview / TL;DR** (2-3 crisp sentences)
2. 🔑 **Key Insights & Major Points** (4-6 bullet points with bold headers)
3. ⚡ **Key Takeaways & Recommended Action Items** (3-4 practical points)

{lang_instruction}
"""
        summary_output = llm_service.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt=self.get_system_prompt(req.language),
            temperature=0.4
        )

        return {
            "document_name": req.document_name,
            "original_word_count": len(words),
            "summary_type": summary_type,
            "summary": summary_output
        }

    def analyze_csv(self, req: CSVAnalysisRequest) -> Dict[str, Any]:
        """
        Parses CSV and generates statistical summary and natural language insights.
        """
        parsed_data = doc_parser.parse_csv(req.csv_content)
        if "error" in parsed_data:
            return parsed_data

        # Generate intelligent summary using metrics
        metrics_summary = []
        if parsed_data.get("numeric_metrics"):
            for col, stats in parsed_data["numeric_metrics"].items():
                metrics_summary.append(f"- Column '{col}': Average = {stats['avg']}, Min = {stats['min']}, Max = {stats['max']}, Total = {stats['total']}")

        headers_str = ", ".join(parsed_data.get("headers", []))
        sample_rows_str = json.dumps(parsed_data.get("preview_rows", [])[:3])

        prompt = f"""You are analyzing a tabular dataset titled '{req.filename}'.
Headers: {headers_str}
Total Rows: {parsed_data.get('total_rows')}

Calculated Numeric Metrics:
{chr(10).join(metrics_summary) if metrics_summary else 'No pure numeric columns.'}

Sample Rows:
{sample_rows_str}

Please generate an executive data analysis report:
1. 📊 **Dataset Profile & Overview**: What does this dataset represent?
2. 🔍 **Key Statistical Findings & Trends**: Highlight high/low values, patterns, and relationships.
3. 💡 **Actionable Insights & Next Steps**: What decisions can be made from this data?
"""
        ai_insights = llm_service.chat_completion(
            messages=[{"role": "user", "content": prompt}],
            system_prompt=self.get_system_prompt(),
            temperature=0.4
        )

        parsed_data["ai_insights"] = ai_insights
        return parsed_data

    def ask_document(self, req: DocumentQARequest) -> Dict[str, Any]:
        return rag_service.answer_question(
            document_text=req.document_text,
            question=req.question,
            language=req.language
        )

    def get_suggested_actions(self, last_query: str, language: str = "en") -> List[str]:
        if language == "hi":
            return [
                "इस दस्तावेज़ के मुख्य बिंदु क्या हैं?",
                "डेटाशीट में औसत और शीर्ष रुझान बताएं",
                "इस रिपोर्ट में उल्लिखित प्रमुख तारीखें और नियम क्या हैं?"
            ]
        elif language == "mr":
            return [
                "या दस्तऐवजाचा मुख्य सारांश सांगा",
                "डेटा विश्लेषण आणि महत्त्वाचे निष्कर्ष काय आहेत?",
                "या अहवालातील प्रमुख शिफारशी कोणत्या आहेत?"
            ]
        return [
            "Summarize the key highlights of this document",
            "What are the top statistical findings in this CSV?",
            "What are the main actionable recommendations?",
            "Extract all deadlines and important dates from the text"
        ]

import json
knowledge_agent = KnowledgeAgent()
