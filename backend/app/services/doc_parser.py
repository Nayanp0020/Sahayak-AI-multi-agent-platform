import io
import csv
import json
import logging
from typing import Dict, Any, List, Optional

logger = logging.getLogger(__name__)

class DocumentParserService:
    def parse_text(self, raw_text: str) -> Dict[str, Any]:
        """
        Parses raw text content and returns structure with word count, character count, and paragraphs.
        """
        paragraphs = [p.strip() for p in raw_text.split("\n\n") if p.strip()]
        words = raw_text.split()
        return {
            "type": "text",
            "character_count": len(raw_text),
            "word_count": len(words),
            "paragraph_count": len(paragraphs),
            "text": raw_text
        }

    def parse_csv(self, csv_content: str) -> Dict[str, Any]:
        """
        Parses CSV string, calculates basic statistics, headers, row preview, and column metrics.
        """
        try:
            reader = csv.DictReader(io.StringIO(csv_content))
            rows = list(reader)
            if not rows:
                return {"error": "Empty CSV or no headers found"}

            headers = list(rows[0].keys())
            total_rows = len(rows)

            # Analyze columns
            numeric_summary: Dict[str, Any] = {}
            categorical_summary: Dict[str, Any] = {}

            for col in headers:
                values = [r[col] for r in rows if r.get(col) is not None and r[col] != ""]
                # Try numeric conversion
                try:
                    num_vals = [float(v.replace(",", "")) for v in values]
                    if num_vals:
                        numeric_summary[col] = {
                            "count": len(num_vals),
                            "min": min(num_vals),
                            "max": max(num_vals),
                            "avg": round(sum(num_vals) / len(num_vals), 2),
                            "total": round(sum(num_vals), 2)
                        }
                except ValueError:
                    # Categorical column
                    freq: Dict[str, int] = {}
                    for v in values:
                        freq[v] = freq.get(v, 0) + 1
                    top_values = sorted(freq.items(), key=lambda x: x[1], reverse=True)[:5]
                    categorical_summary[col] = {
                        "unique_count": len(freq),
                        "top_values": dict(top_values)
                    }

            return {
                "type": "csv",
                "headers": headers,
                "total_rows": total_rows,
                "preview_rows": rows[:10],
                "all_rows": rows[:100], # Keep lightweight
                "numeric_metrics": numeric_summary,
                "categorical_metrics": categorical_summary
            }
        except Exception as e:
            logger.error(f"Error parsing CSV: {e}")
            return {"error": str(e)}

    def parse_pdf_bytes(self, pdf_bytes: bytes) -> Dict[str, Any]:
        """
        Extracts text from PDF bytes using pypdf if available.
        """
        try:
            from pypdf import PdfReader
            reader = PdfReader(io.BytesIO(pdf_bytes))
            text_pages = []
            for i, page in enumerate(reader.pages):
                text_pages.append(page.extract_text() or "")
            full_text = "\n\n".join(text_pages)
            return {
                "type": "pdf",
                "total_pages": len(reader.pages),
                "text": full_text,
                "word_count": len(full_text.split())
            }
        except ImportError:
            # Fallback if pypdf is not installed
            return {
                "type": "pdf",
                "error": "pypdf library not installed. Please install pypdf to parse binary PDF files.",
                "text": ""
            }
        except Exception as e:
            logger.error(f"PDF parsing error: {e}")
            return {"error": str(e), "text": ""}

doc_parser = DocumentParserService()
