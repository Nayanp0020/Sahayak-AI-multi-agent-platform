import re
import math
from typing import List, Dict, Any
from .llm_service import llm_service

class RAGService:
    def chunk_text(self, text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
        """
        Splits raw text into manageable chunks with overlap.
        """
        words = text.split()
        if not words:
            return []
        
        chunks = []
        start = 0
        while start < len(words):
            end = min(start + chunk_size, len(words))
            chunk = " ".join(words[start:end])
            chunks.append(chunk)
            if end == len(words):
                break
            start += chunk_size - overlap
        return chunks

    def search_chunks(self, query: str, chunks: List[str], top_k: int = 3) -> List[str]:
        """
        Calculates simple BM25/keyword frequency overlap to find most relevant chunks.
        """
        if not chunks:
            return []
        
        query_terms = set(re.findall(r"\w+", query.lower()))
        scored_chunks = []

        for chunk in chunks:
            chunk_words = re.findall(r"\w+", chunk.lower())
            if not chunk_words:
                continue
            
            # Simple TF score
            score = sum(chunk_words.count(term) for term in query_terms)
            scored_chunks.append((score, chunk))

        scored_chunks.sort(key=lambda x: x[0], reverse=True)
        top_results = [chunk for score, chunk in scored_chunks[:top_k] if score > 0]
        
        # If no strict keyword matches, return first chunk as context
        if not top_results and chunks:
            top_results = chunks[:top_k]

        return top_results

    def answer_question(self, document_text: str, question: str, language: str = "en") -> Dict[str, Any]:
        """
        Performs RAG query against document text and generates grounded answer with citations.
        """
        chunks = self.chunk_text(document_text)
        relevant_chunks = self.search_chunks(question, chunks, top_k=3)
        context = "\n\n--- CHUNK ---\n\n".join(relevant_chunks)

        lang_instruction = {
            "hi": "Please respond in clear, helpful Hindi (हिन्दी).",
            "mr": "Please respond in clear, helpful Marathi (मराठी).",
            "en": "Please respond in English."
        }.get(language, "Please respond in English.")

        system_prompt = (
            "You are Gyan Sahayak, an intelligent document analysis assistant. "
            "Your task is to answer the user's question accurately using ONLY the provided document context. "
            "If the answer cannot be found in the context, explicitly say so rather than making things up. "
            f"{lang_instruction}"
        )

        user_prompt = (
            f"Context from Document:\n{context}\n\n"
            f"User Question: {question}\n\n"
            "Provide a clear, well-structured answer citing specific facts from the document."
        )

        response_text = llm_service.chat_completion(
            messages=[{"role": "user", "content": user_prompt}],
            system_prompt=system_prompt,
            temperature=0.3
        )

        return {
            "question": question,
            "answer": response_text,
            "context_chunks_used": len(relevant_chunks),
            "relevant_snippets": relevant_chunks
        }

rag_service = RAGService()
