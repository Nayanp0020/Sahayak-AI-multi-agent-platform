import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  GraduationCap, 
  Sprout, 
  BookOpen, 
  Briefcase, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Search,
  ChevronRight
} from 'lucide-react';

export const HomePage = ({ setActivePage }) => {
  const { t } = useLanguage();
  const [globalSearch, setGlobalSearch] = useState('');

  const agents = [
    {
      id: 'student',
      title: 'Vidya Sahayak',
      titleVernacular: 'विद्या सहायक',
      category: 'Education & Scholarships',
      icon: GraduationCap,
      description: 'Discover verified Indian scholarships, generate balanced study timetables, and manage exam milestone checklists.',
      features: ['Scholarship Matcher & Deadlines', 'Weekly Timetable Generator', 'Pomodoro Focus Planner', 'Course & Merit Aid'],
      accentColor: 'var(--student-indigo)',
      badgeClass: 'badge-student',
      popularQuery: 'Find engineering scholarships under ₹8L income'
    },
    {
      id: 'farmer',
      title: 'Krishi Sahayak',
      titleVernacular: 'कृषि सहायक',
      category: 'Agriculture & Subsidies',
      icon: Sprout,
      description: 'Explore central and state schemes (PM-KISAN, PMFBY), calculate 4-step eligibility, and view required document guides.',
      features: ['PM-KISAN & State Scheme Explorer', '4-Step Eligibility Wizard', 'PM-KUSUM Solar Pump Subsidy', 'Crop Insurance Guidance'],
      accentColor: 'var(--farmer-emerald)',
      badgeClass: 'badge-farmer',
      popularQuery: 'Am I eligible for 60% solar pump subsidy?'
    },
    {
      id: 'knowledge',
      title: 'Gyan Sahayak',
      titleVernacular: 'ज्ञान सहायक',
      category: 'Document & Data Intelligence',
      icon: BookOpen,
      description: 'Summarize government circulars, compute automated statistics on CSV spreadsheets, and run grounded document Q&A.',
      features: ['PDF & Text Summarizer', 'CSV Column Metrics & Trends', 'Contextual Document Q&A', 'Action Items & Deadlines'],
      accentColor: 'var(--knowledge-cyan)',
      badgeClass: 'badge-knowledge',
      popularQuery: 'Analyze crop production CSV for top states'
    },
    {
      id: 'career',
      title: 'Career Sahayak',
      titleVernacular: 'करियर सहायक',
      category: 'Career & Upskilling',
      icon: Briefcase,
      description: 'Audit your resume with ATS scoring, practice real-time mock interviews with feedback, and explore structured roadmaps.',
      features: ['ATS Resume Audit & Keywords', 'Interactive Mock Interview Room', 'Tech Career Roadmaps', 'Internship & Job Tips'],
      accentColor: 'var(--career-purple)',
      badgeClass: 'badge-career',
      popularQuery: 'Score my resume for Full Stack Developer'
    }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    const q = globalSearch.toLowerCase();
    if (q.includes('scholarship') || q.includes('student') || q.includes('timetable') || q.includes('study') || q.includes('exam')) {
      setActivePage('student');
    } else if (q.includes('farmer') || q.includes('scheme') || q.includes('kisan') || q.includes('solar') || q.includes('crop') || q.includes('bima')) {
      setActivePage('farmer');
    } else if (q.includes('resume') || q.includes('interview') || q.includes('job') || q.includes('career') || q.includes('roadmap')) {
      setActivePage('career');
    } else {
      setActivePage('knowledge');
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '48px' }}>
      
      {/* Hero Section */}
      <section style={{ padding: '48px 0 32px 0' }}>
        <div className="app-container">
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            
            {/* Top Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '16px' }}>
              <span className="badge badge-saffron" style={{ fontSize: '0.8rem', padding: '4px 12px', borderRadius: '20px' }}>
                <Sparkles size={13} />
                {t('multilingualBadge')}
              </span>
            </div>

            {/* Main Headline */}
            <h1 style={{
              fontSize: 'clamp(2rem, 4.5vw, 3rem)',
              lineHeight: 1.2,
              marginBottom: '16px',
              fontWeight: '700',
              letterSpacing: '-0.025em'
            }}>
              {t('heroTitle')}
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '28px',
              maxWidth: '640px',
              margin: '0 auto 28px auto'
            }}>
              {t('heroDescription')}
            </p>

            {/* Clean Unified Search Bar */}
            <form 
              onSubmit={handleSearchSubmit}
              style={{
                maxWidth: '640px',
                margin: '0 auto 20px auto',
                display: 'flex',
                gap: '8px',
                background: 'var(--bg-card)',
                padding: '6px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '10px', color: 'var(--text-muted)' }}>
                <Search size={18} />
              </div>
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Ask about scholarships, PM-KISAN, PDF summary, ATS resume..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.92rem',
                  color: 'var(--text-primary)',
                  fontFamily: 'Inter, sans-serif'
                }}
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.88rem' }}
              >
                <span>Find Agent</span>
                <ArrowRight size={15} />
              </button>
            </form>

            {/* Quick Filter Chips */}
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <button onClick={() => setActivePage('student')} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>
                🎓 Vidya (Student)
              </button>
              <button onClick={() => setActivePage('farmer')} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>
                🌾 Krishi (Farmer)
              </button>
              <button onClick={() => setActivePage('knowledge')} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>
                📚 Gyan (Document)
              </button>
              <button onClick={() => setActivePage('career')} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>
                💼 Career (Resume)
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Subtle Active Announcement Strip */}
      <section style={{ margin: '8px 0 32px 0' }}>
        <div className="app-container">
          <div style={{
            padding: '10px 18px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            fontSize: '0.86rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-saffron" style={{ fontSize: '0.7rem' }}>
                Active Updates
              </span>
              <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
                AICTE Pragati (₹50,000/yr) & PM-KISAN 17th Installment registration open now.
              </span>
            </div>
            <button 
              onClick={() => setActivePage('student')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-saffron)',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '0.82rem',
                padding: 0
              }}
            >
              Check Deadlines <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Specialized AI Agents Section */}
      <section style={{ padding: '16px 0 36px 0' }}>
        <div className="app-container">
          
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '6px' }}>
              Specialized AI Assistants
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto', fontSize: '0.92rem' }}>
              Engineered with domain-specific knowledge bases, official portals, and algorithmic tools.
            </p>
          </div>

          <div className="grid-cols-2" style={{ gap: '20px' }}>
            {agents.map((agent) => {
              const Icon = agent.icon;
              return (
                <div 
                  key={agent.id}
                  className="card-container"
                  style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    {/* Card Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          background: 'var(--bg-card-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid var(--border-color)',
                          color: agent.accentColor
                        }}>
                          <Icon size={22} />
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                            <h3 className="font-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
                              {agent.title}
                            </h3>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              ({agent.titleVernacular})
                            </span>
                          </div>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                            {agent.category}
                          </span>
                        </div>
                      </div>
                      <span className={`badge ${agent.badgeClass}`}>
                        Ready
                      </span>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                      {agent.description}
                    </p>

                    {/* Features List */}
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        {agent.features.map((feat, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                            <Check size={13} style={{ color: agent.accentColor, flexShrink: 0 }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div style={{
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      "{agent.popularQuery}"
                    </span>
                    <button
                      onClick={() => setActivePage(agent.id)}
                      className="btn-secondary"
                      style={{
                        padding: '6px 14px',
                        fontSize: '0.84rem',
                        fontWeight: '600'
                      }}
                    >
                      <span>Open Agent</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Clean Platform Metrics Section */}
      <section style={{ padding: '24px 0' }}>
        <div className="app-container">
          <div className="card-container" style={{ padding: '28px 24px', textAlign: 'center' }}>
            <h3 className="font-heading" style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
              Built for Public Utility & Accessibility Across India
            </h3>
            
            <div className="grid-cols-4" style={{ gap: '16px' }}>
              <div style={{ padding: '12px' }}>
                <div className="font-heading" style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary-saffron)' }}>
                  25+
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  Verified Scholarships
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Engineering, Merit & State Aid
                </div>
              </div>

              <div style={{ padding: '12px' }}>
                <div className="font-heading" style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--farmer-emerald)' }}>
                  20+
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  Agricultural Schemes
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  PM-KISAN, PMFBY & Solar
                </div>
              </div>

              <div style={{ padding: '12px' }}>
                <div className="font-heading" style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--student-indigo)' }}>
                  3
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  Supported Languages
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  English, हिन्दी, मराठी
                </div>
              </div>

              <div style={{ padding: '12px' }}>
                <div className="font-heading" style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--career-purple)' }}>
                  100%
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  Free Public Access
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Zero paywalls or hidden fees
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
