import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Layers, 
  Cpu, 
  Database, 
  Code, 
  Sparkles, 
  CheckCircle2
} from 'lucide-react';

export const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in" style={{ padding: '24px 0 48px 0' }}>
      <div className="app-container" style={{ maxWidth: '900px' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-saffron" style={{ marginBottom: '8px' }}>
            Mission & Architecture
          </span>
          <h1 className="font-heading" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', margin: '0 0 8px 0' }}>
            About Sahayak AI
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
            An intelligent multi-agent platform addressing the challenge of scattered public information for students, farmers, and citizens across India.
          </p>
        </div>

        {/* Problem & Solution Grid */}
        <div className="grid-cols-2" style={{ gap: '20px', marginBottom: '28px' }}>
          <div className="card-container" style={{ padding: '24px' }}>
            <h3 className="font-heading" style={{ fontSize: '1.1rem', color: '#EF4444', marginBottom: '10px' }}>
              The Problem
            </h3>
            <ul style={{ paddingLeft: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Scattered Portals</strong>: Crucial aid information is fragmented across 50+ central, state, and private portals with confusing navigation.</li>
              <li><strong>Complex Bureaucracy</strong>: Understanding eligibility clauses and required documents often requires informal middlemen.</li>
              <li><strong>Generic LLM Hallucinations</strong>: Standard generic chatbots hallucinate scheme guidelines, deadlines, and eligibility terms.</li>
            </ul>
          </div>

          <div className="card-container" style={{ padding: '24px' }}>
            <h3 className="font-heading" style={{ fontSize: '1.1rem', color: 'var(--farmer-emerald)', marginBottom: '10px' }}>
              The Sahayak AI Solution
            </h3>
            <ul style={{ paddingLeft: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Specialized Multi-Agents</strong>: Dedicated AI assistants for Education (Vidya), Agriculture (Krishi), Documents (Gyan), and Careers.</li>
              <li><strong>High-Fidelity Knowledge Base</strong>: Pre-indexed datasets of verified schemes, scholarships, and ATS keyword maps.</li>
              <li><strong>Native Multilingual Support</strong>: First-class support for English, Hindi (हिन्दी), and Marathi (मराठी) with text-to-speech.</li>
            </ul>
          </div>
        </div>

        {/* Architecture Card */}
        <div className="card-container" style={{ padding: '24px', marginBottom: '28px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} style={{ color: 'var(--primary-saffron)' }} />
            System Architecture
          </h3>
          
          <div style={{
            background: 'var(--bg-card-subtle)',
            padding: '16px',
            borderRadius: '10px',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            lineHeight: 1.45,
            overflowX: 'auto',
            border: '1px solid var(--border-color)',
            marginBottom: '16px'
          }}>
            <pre>{`                    [ User Client (Browser) ]
                                │
             ┌──────────────────┴──────────────────┐
             ▼                                     ▼
  [ React 18 Multilingual UI ]             [ Standalone Mode ]
             │ (REST / JSON)             (Zero-dependency fallback)
             ▼
  ┌────────────────────────────────────────────────────────┐
  │            FastAPI Multi-Agent Gateway                 │
  └────────────────────────────┬───────────────────────────┘
                               │
    ┌───────────────┬──────────┴─────┬─────────────────┐
    ▼               ▼                ▼                 ▼
 [Vidya Sahayak] [Krishi Sahayak] [Gyan Sahayak] [Career Sahayak]
 (Scholarships &  (Schemes &      (PDF & CSV      (ATS Resumes &
  Timetables)      4-Step Elig)    RAG Engine)     Mock Interview)
    │               │                │                 │
    └───────────────┴──────────┬─────┴─────────────────┘
                               ▼
                 [ Groq Llama 3 LLM Service ]
                               +
                [ Local Knowledge Datasets ]`}</pre>
          </div>

          <div className="grid-cols-4" style={{ gap: '10px' }}>
            <div style={{ padding: '10px', background: 'var(--bg-card-subtle)', borderRadius: '8px', textAlign: 'center' }}>
              <Code size={18} style={{ color: 'var(--student-indigo)', marginBottom: '3px' }} />
              <div style={{ fontWeight: '600', fontSize: '0.8rem' }}>React 18 + Vite</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Frontend</div>
            </div>
            <div style={{ padding: '10px', background: 'var(--bg-card-subtle)', borderRadius: '8px', textAlign: 'center' }}>
              <Cpu size={18} style={{ color: 'var(--farmer-emerald)', marginBottom: '3px' }} />
              <div style={{ fontWeight: '600', fontSize: '0.8rem' }}>FastAPI</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Orchestration</div>
            </div>
            <div style={{ padding: '10px', background: 'var(--bg-card-subtle)', borderRadius: '8px', textAlign: 'center' }}>
              <Sparkles size={18} style={{ color: 'var(--primary-saffron)', marginBottom: '3px' }} />
              <div style={{ fontWeight: '600', fontSize: '0.8rem' }}>Groq / Llama 3</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>LLM Inference</div>
            </div>
            <div style={{ padding: '10px', background: 'var(--bg-card-subtle)', borderRadius: '8px', textAlign: 'center' }}>
              <Database size={18} style={{ color: 'var(--career-purple)', marginBottom: '3px' }} />
              <div style={{ fontWeight: '600', fontSize: '0.8rem' }}>FAISS + JSON</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>RAG Knowledge</div>
            </div>
          </div>
        </div>

        {/* Future Roadmap */}
        <div className="card-container" style={{ padding: '24px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '14px' }}>
            Platform Roadmap
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--farmer-emerald)' }} />
              <span>Native Mobile App (Android/PWA)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--farmer-emerald)' }} />
              <span>Full Vernacular Speech STT/TTS</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--farmer-emerald)' }} />
              <span>WhatsApp / SMS Query Integration</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--farmer-emerald)' }} />
              <span>Direct CSC Portal API Connectors</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
