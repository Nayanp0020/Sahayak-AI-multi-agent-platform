import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { mockCareerRoadmaps } from '../services/mockData';
import { AgentChatWidget } from '../components/AgentChatWidget';
import { 
  Briefcase, 
  FileCheck, 
  Award, 
  Map, 
  Sparkles, 
  Send
} from 'lucide-react';

export const CareerPage = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('resume');

  // Tab 1: Resume Analyzer State
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [experienceLevel, setExperienceLevel] = useState('Entry Level');
  const [resumeResult, setResumeResult] = useState(null);
  const [analyzingResume, setAnalyzingResume] = useState(false);

  // Tab 2: Mock Interview State
  const [interviewRole, setInterviewRole] = useState('AI / Machine Learning Engineer');
  const [interviewDifficulty, setInterviewDifficulty] = useState('Medium');
  const [interviewQuestions, setInterviewQuestions] = useState(null);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerEvaluation, setAnswerEvaluation] = useState(null);
  const [evaluatingAnswer, setEvaluatingAnswer] = useState(false);

  // Tab 3: Roadmaps State
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const res = await api.getCareerRoadmaps();
      const list = res.data || mockCareerRoadmaps;
      setRoadmaps(list);
      if (list.length > 0) setSelectedRoadmap(list[0]);
    } catch (err) {
      console.error(err);
    }
  };

  // Resume Analysis Handler
  const handleAnalyzeResume = async () => {
    if (!resumeText.trim()) {
      alert("Please paste your resume text or load a sample.");
      return;
    }
    setAnalyzingResume(true);
    try {
      const res = await api.analyzeResume(resumeText, targetRole, experienceLevel);
      setResumeResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingResume(false);
    }
  };

  // Mock Interview Handlers
  const handleGenerateQuestions = async () => {
    setGeneratingQuestions(true);
    setAnswerEvaluation(null);
    setUserAnswer('');
    try {
      const res = await api.generateInterviewQuestions(interviewRole, interviewDifficulty, 3);
      setInterviewQuestions(res.data?.questions || [
        "Explain the difference between supervised, unsupervised, and reinforcement learning.",
        "How would you optimize a slow-performing database query in a web application?",
        "Describe a challenging technical project you built from scratch."
      ]);
      setCurrentQuestionIdx(0);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingQuestions(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim() || !interviewQuestions) return;
    setEvaluatingAnswer(true);
    try {
      const qText = interviewQuestions[currentQuestionIdx];
      const res = await api.evaluateInterviewAnswer(qText, userAnswer, interviewRole);
      setAnswerEvaluation(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluatingAnswer(false);
    }
  };

  const sampleResume = `Priya Sharma | priya.sharma@example.com | GitHub: github.com/priyasharma
Education: B.Tech in Computer Science Engineering (CGPA: 8.6)
Skills: Python, JavaScript, React.js, FastAPI, PostgreSQL, Git, Machine Learning
Projects:
1. Sahayak AI Portal: Built a multi-agent system using FastAPI and React for student scholarships and farmer assistance. Integrated Groq LLMs.
2. Crop Yield Predictor: Built Random Forest regression model on Indian agricultural data with 88% accuracy using Scikit-Learn.
Experience: Intern at AgriTech Labs - developed REST APIs for IoT soil moisture sensors.`;

  const careerPrompts = language === 'hi'
    ? [
        "रिज्यूमे में ATS स्कोर 90+ कैसे बनाएं?",
        "AI / ML इंजीनियर के लिए मॉक इंटरव्यू प्रश्न दें",
        "डेटा एनालिस्ट के रूप में करियर कैसे शुरू करें?"
      ]
    : language === 'mr'
    ? [
        "रेझ्युमे अधिक आकर्षक व प्रभावी कसा बनवावा?",
        "फुल स्टॅक वेब डेव्हलपमेंटसाठी मुलाखत तयारी",
        "अ‍ॅग्री-टेक क्षेत्रात रोजगाराच्या संधी कोणत्या आहेत?"
      ]
    : [
        "How do I optimize my resume for Applicant Tracking Systems (ATS)?",
        "Start a mock interview for Full Stack Web Developer",
        "Explain the key milestones in the AI/ML Engineer roadmap",
        "What projects should I build to stand out for software internships?"
      ];

  return (
    <div className="animate-fade-in" style={{ padding: '24px 0 48px 0' }}>
      <div className="app-container">
        
        {/* Header Banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--career-purple)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <Briefcase size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 className="font-heading" style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700' }}>
                {t('careerPageTitle')}
              </h1>
              <span className="badge badge-career">Career AI</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.85rem' }}>
              {t('careerPageSubtitle')}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-list">
          <button 
            className={`tab-btn ${activeTab === 'resume' ? 'active' : ''}`}
            onClick={() => setActiveTab('resume')}
          >
            <FileCheck size={16} />
            <span>{t('tabResume')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'interview' ? 'active' : ''}`}
            onClick={() => setActiveTab('interview')}
          >
            <Award size={16} />
            <span>{t('tabMockInterview')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'roadmaps' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmaps')}
          >
            <Map size={16} />
            <span>{t('tabRoadmaps')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <Sparkles size={16} />
            <span>{t('tabCareerChat')}</span>
          </button>
        </div>

        {/* TAB 1: ATS RESUME ANALYZER */}
        {activeTab === 'resume' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 420px) 1fr', gap: '20px' }}>
            
            {/* Input Column */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                  Resume Plain Text
                </h3>
                <button
                  onClick={() => setResumeText(sampleResume)}
                  className="btn-secondary"
                  style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                >
                  Load Sample
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '600', marginBottom: '3px' }}>Target Role:</label>
                  <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="select-field"
                    style={{ fontSize: '0.82rem', padding: '6px 8px' }}
                  >
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="AI / Machine Learning">AI / ML Engineer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Agri-Tech">Agri-Tech Specialist</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '600', marginBottom: '3px' }}>Experience:</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="select-field"
                    style={{ fontSize: '0.82rem', padding: '6px 8px' }}
                  >
                    <option value="Entry Level">Entry Level (0-2y)</option>
                    <option value="Mid Level">Mid Level (2-5y)</option>
                    <option value="Senior">Senior (5+y)</option>
                  </select>
                </div>
              </div>

              <textarea
                rows={11}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste the plain text of your resume (Education, Skills, Experience, Projects)..."
                className="textarea-field"
                style={{ fontSize: '0.82rem', marginBottom: '12px' }}
              />

              <button
                onClick={handleAnalyzeResume}
                disabled={analyzingResume || !resumeText.trim()}
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  background: 'var(--career-purple)',
                  fontSize: '0.85rem'
                }}
              >
                <Sparkles size={15} />
                <span>{analyzingResume ? 'Auditing...' : 'Analyze ATS Score'}</span>
              </button>
            </div>

            {/* Output Column */}
            <div>
              {!resumeResult ? (
                <div className="card-container" style={{ padding: '40px', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <FileCheck size={40} style={{ color: 'var(--career-purple)', opacity: 0.4, marginBottom: '12px' }} />
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
                    ATS Score & Audit Report
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', fontSize: '0.85rem' }}>
                    Paste your resume text on the left to receive an ATS compatibility score, missing keywords, and improvement suggestions.
                  </p>
                </div>
              ) : (
                <div className="card-container" style={{ padding: '20px' }}>
                  
                  {/* Top Score Banner */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'var(--bg-card-subtle)',
                    marginBottom: '16px',
                    border: '1px solid var(--border-color)'
                  }}>
                    <div>
                      <span className="badge badge-career" style={{ fontSize: '0.65rem' }}>
                        {resumeResult.target_role} ({resumeResult.experience_level})
                      </span>
                      <h3 className="font-heading" style={{ fontSize: '1.15rem', margin: '2px 0 0 0' }}>
                        ATS Compatibility Score
                      </h3>
                    </div>

                    <div style={{
                      fontSize: '1.8rem',
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: '700',
                      color: resumeResult.ats_score >= 80 ? '#10B981' : resumeResult.ats_score >= 65 ? '#F59E0B' : '#EF4444'
                    }}>
                      {resumeResult.ats_score}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/100</span>
                    </div>
                  </div>

                  {/* Keywords Breakdown */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ padding: '10px', background: 'rgba(16,185,129,0.06)', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.15)' }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: '600', color: '#10B981', marginBottom: '4px' }}>
                        ✓ Detected ({resumeResult.found_keywords?.length}):
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                        {resumeResult.found_keywords?.map(k => (
                          <span key={k} style={{ background: '#10B981', color: '#fff', padding: '1px 6px', borderRadius: '10px', fontSize: '0.68rem', fontWeight: '500' }}>
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ padding: '10px', background: 'rgba(239,68,68,0.06)', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.15)' }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: '600', color: '#EF4444', marginBottom: '4px' }}>
                        Missing Recommended:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                        {resumeResult.missing_keywords?.map(k => (
                          <span key={k} style={{ background: '#EF4444', color: '#fff', padding: '1px 6px', borderRadius: '10px', fontSize: '0.68rem', fontWeight: '500' }}>
                            + {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Detailed AI Feedback */}
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.55, whiteSpace: 'pre-line' }}>
                    {resumeResult.detailed_feedback}
                  </div>

                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: MOCK INTERVIEW ROOM */}
        {activeTab === 'interview' && (
          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <div className="card-container" style={{ padding: '24px' }}>
              
              {/* Setup Toolbar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
                    AI Mock Interview Simulator
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                    Practice role-specific technical questions with structured AI evaluation.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <select
                    value={interviewRole}
                    onChange={(e) => setInterviewRole(e.target.value)}
                    className="select-field"
                    style={{ width: '190px', fontSize: '0.82rem', padding: '6px 8px' }}
                  >
                    <option value="AI / Machine Learning Engineer">AI / ML Engineer</option>
                    <option value="Full Stack Web Developer">Full Stack Developer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Agri-Tech Specialist">Agri-Tech Specialist</option>
                  </select>

                  <button
                    onClick={handleGenerateQuestions}
                    disabled={generatingQuestions}
                    className="btn-primary"
                    style={{ background: 'var(--career-purple)', fontSize: '0.82rem', padding: '6px 14px' }}
                  >
                    <Sparkles size={14} />
                    <span>{generatingQuestions ? 'Generating...' : 'Start'}</span>
                  </button>
                </div>
              </div>

              {/* Active Question & Answer Section */}
              {interviewQuestions ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span className="badge badge-career" style={{ fontSize: '0.7rem' }}>
                      Question {currentQuestionIdx + 1} of {interviewQuestions.length}
                    </span>

                    <div style={{ display: 'flex', gap: '4px' }}>
                      {interviewQuestions.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => { setCurrentQuestionIdx(idx); setAnswerEvaluation(null); setUserAnswer(''); }}
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '50%',
                            border: '1px solid var(--border-color)',
                            background: currentQuestionIdx === idx ? 'var(--career-purple)' : 'var(--bg-card-subtle)',
                            color: currentQuestionIdx === idx ? '#fff' : 'var(--text-secondary)',
                            fontWeight: '600',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question Box */}
                  <div style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'var(--bg-card-subtle)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    marginBottom: '14px'
                  }}>
                    {interviewQuestions[currentQuestionIdx]}
                  </div>

                  {/* Candidate Answer Box */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px' }}>
                      Your Answer:
                    </label>
                    <textarea
                      rows={4}
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Type your structured technical answer here..."
                      className="textarea-field"
                      style={{ fontSize: '0.85rem' }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      💡 Tip: Include technical terms, trade-offs, and concrete examples.
                    </span>

                    <button
                      onClick={handleEvaluateAnswer}
                      disabled={evaluatingAnswer || !userAnswer.trim()}
                      className="btn-primary"
                      style={{ background: 'var(--career-purple)', fontSize: '0.84rem' }}
                    >
                      <Sparkles size={14} />
                      <span>{evaluatingAnswer ? 'Evaluating...' : 'Submit for AI Score'}</span>
                    </button>
                  </div>

                  {/* AI Answer Evaluation Report */}
                  {answerEvaluation && (
                    <div style={{
                      padding: '16px',
                      borderRadius: '10px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)',
                      marginTop: '16px'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span className="badge badge-career">
                          Performance Evaluation
                        </span>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--career-purple)' }}>
                          Score: {answerEvaluation.score}/100
                        </div>
                      </div>

                      <div style={{ fontSize: '0.86rem', lineHeight: 1.55, whiteSpace: 'pre-line' }}>
                        {answerEvaluation.feedback}
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                  <Award size={40} style={{ color: 'var(--career-purple)', opacity: 0.4, marginBottom: '12px' }} />
                  <h4 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '4px' }}>
                    Ready to practice for interviews?
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginBottom: '14px' }}>
                    Select your target discipline above and click <strong>"Start"</strong>.
                  </p>
                  <button onClick={handleGenerateQuestions} className="btn-primary" style={{ background: 'var(--career-purple)', fontSize: '0.85rem' }}>
                    <Sparkles size={14} />
                    <span>Start Mock Interview</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB 3: CAREER ROADMAPS */}
        {activeTab === 'roadmaps' && (
          <div>
            {/* Roadmap Selectors */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '2px' }}>
              {roadmaps.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRoadmap(r)}
                  className={selectedRoadmap?.id === r.id ? 'btn-primary' : 'btn-secondary'}
                  style={{
                    background: selectedRoadmap?.id === r.id ? 'var(--career-purple)' : undefined,
                    whiteSpace: 'nowrap',
                    fontSize: '0.82rem',
                    padding: '6px 14px'
                  }}
                >
                  {r.title}
                </button>
              ))}
            </div>

            {/* Selected Roadmap Timeline */}
            {selectedRoadmap && (
              <div className="card-container" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                  <div>
                    <span className="badge badge-career" style={{ marginBottom: '4px' }}>
                      {selectedRoadmap.category}
                    </span>
                    <h3 className="font-heading" style={{ fontSize: '1.25rem', margin: 0 }}>
                      {selectedRoadmap.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      {selectedRoadmap.overview}
                    </p>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Estimated Duration:</div>
                    <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.88rem' }}>{selectedRoadmap.duration}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--farmer-emerald)', fontWeight: '600', marginTop: '1px' }}>
                      Salary: {selectedRoadmap.average_salary}
                    </div>
                  </div>
                </div>

                {/* Milestone Timeline Steps */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '18px' }}>
                  {selectedRoadmap.milestones?.map((m, idx) => (
                    <div key={idx} style={{
                      padding: '16px',
                      borderRadius: '10px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)'
                    }}>
                      <div style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--career-purple)', marginBottom: '6px' }}>
                        {m.phase}
                      </div>

                      <div style={{ marginBottom: '8px' }}>
                        <strong style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Core Skills:</strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '3px' }}>
                          {m.skills?.map(s => (
                            <span key={s} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '2px 7px', borderRadius: '5px', fontSize: '0.74rem' }}>
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: '6px', fontSize: '0.78rem' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Projects: </strong>
                        <span style={{ color: 'var(--text-primary)' }}>{m.projects?.join(' • ')}</span>
                      </div>

                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        <strong>Resources: </strong>
                        {m.free_resources?.join(' • ')}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

          </div>
        )}

        {/* TAB 4: CAREER AI CHAT */}
        {activeTab === 'chat' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <AgentChatWidget
              agentId="career"
              agentName="Career Sahayak"
              agentAvatar="💼"
              themeGradient="var(--career-purple)"
              suggestedPrompts={careerPrompts}
              placeholderText="Ask Career Sahayak about resume tips, interview questions, or roadmaps..."
            />
          </div>
        )}

      </div>
    </div>
  );
};
