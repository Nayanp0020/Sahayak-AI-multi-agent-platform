import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Sparkles, ExternalLink } from 'lucide-react';

export const Footer = ({ setActivePage }) => {
  const { t } = useLanguage();

  return (
    <footer style={{
      marginTop: '48px',
      borderTop: '1px solid var(--border-color)',
      background: 'var(--bg-card)',
      padding: '40px 0 24px 0'
    }}>
      <div className="app-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '28px', marginBottom: '28px' }}>
          
          {/* Col 1: Platform Overview */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '7px',
                background: 'var(--primary-saffron)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <Sparkles size={15} />
              </div>
              <h3 className="font-heading" style={{ fontSize: '1.1rem', margin: 0, fontWeight: '700' }}>
                {t('appName')}
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
              Empowering India's students, farmers, and rural citizens with specialized, multilingual multi-agent intelligence.
            </p>
            <div style={{ display: 'flex', gap: '6px' }}>
              <span className="badge badge-saffron">Public Utility</span>
              <span className="badge badge-farmer">100% Free</span>
            </div>
          </div>

          {/* Col 2: Specialized Agents */}
          <div>
            <h4 className="font-heading" style={{ fontSize: '0.92rem', marginBottom: '12px', color: 'var(--text-primary)', fontWeight: '600' }}>
              Specialized AI Agents
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>
                <button onClick={() => setActivePage('student')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem', padding: 0, textAlign: 'left' }}>
                  🎓 <strong>Vidya Sahayak</strong> — Scholarships & Timetable
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('farmer')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem', padding: 0, textAlign: 'left' }}>
                  🌾 <strong>Krishi Sahayak</strong> — Schemes & Eligibility
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('knowledge')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem', padding: 0, textAlign: 'left' }}>
                  📚 <strong>Gyan Sahayak</strong> — PDF & CSV Analytics
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('career')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.82rem', padding: 0, textAlign: 'left' }}>
                  💼 <strong>Career Sahayak</strong> — Resume & Mock Interview
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official National Helplines */}
          <div>
            <h4 className="font-heading" style={{ fontSize: '0.92rem', marginBottom: '12px', color: 'var(--text-primary)', fontWeight: '600' }}>
              National Helpline Numbers
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <Phone size={13} style={{ color: 'var(--farmer-emerald)' }} />
                <span>Kisan Call Center: <strong>1800-180-1551</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <Phone size={13} style={{ color: 'var(--primary-saffron)' }} />
                <span>PM-KISAN Helpline: <strong>155261</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <ExternalLink size={13} style={{ color: 'var(--student-indigo)' }} />
                <span>NSP Scholarship Desk: <strong>0120-6619540</strong></span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '16px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          fontSize: '0.78rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} Sahayak AI. Open & free public assistance platform.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span>FastAPI Backend</span>
            <span>•</span>
            <span>React 18</span>
            <span>•</span>
            <span>Groq Llama 3</span>
            <span>•</span>
            <span>FAISS RAG</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
